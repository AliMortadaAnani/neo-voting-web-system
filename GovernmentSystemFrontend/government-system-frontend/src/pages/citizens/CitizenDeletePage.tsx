import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { fetchCitizenFormSchema } from "../../schemas/citizen.schemas";
import type { CitizenFetchRequestDTO } from "../../types/citizen.types";
import { useCitizenMutations } from "../../hooks/useCitizens";

export const CitizenDeletePage = () => {
  const {
    deleteCitizen,
    isDeletingCitizen,
    isDeleteCitizenError,
    deleteCitizenError,
  } = useCitizenMutations();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CitizenFetchRequestDTO>({
    resolver: zodResolver(fetchCitizenFormSchema),
    defaultValues: {
      nationalId: "",
    },
  });

  const onSubmit = (data: CitizenFetchRequestDTO) => {
    deleteCitizen(data, {
      onSuccess: () => {
        reset();
      },
    });
  };

  return (
    <div className="mx-auto max-w-md rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <h1 className="mb-4 text-xl font-semibold text-gray-900">
        Delete Citizen
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label
            htmlFor="nationalId"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            National ID
          </label>
          <input
            id="nationalId"
            type="text"
            placeholder="Enter National ID"
            disabled={isDeletingCitizen}
            {...register("nationalId")}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none"
          />
          {errors.nationalId && (
            <p className="mt-1 text-xs text-red-600">
              {errors.nationalId.message}
            </p>
          )}
        </div>

        {isDeleteCitizenError && (
          <p className="rounded-md bg-red-50 p-2 text-sm text-red-700">
            {deleteCitizenError?.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isDeletingCitizen}
          className="w-full rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isDeletingCitizen ? "Deleting..." : "Delete Citizen"}
        </button>
      </form>
    </div>
  );
};
