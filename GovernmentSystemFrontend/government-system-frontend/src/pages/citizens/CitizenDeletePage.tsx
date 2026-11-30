import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { fetchCitizenFormSchema } from "../../schemas/citizen.schemas";
import {
  GOVERNORATE_NAMES,
  type CitizenFetchRequestDTO,
} from "../../types/citizen.types";
import { useCitizen, useCitizenMutations } from "../../hooks/useCitizens";
import { MainPageHeader } from "../../components/general/MainPageHeader";
import { Button } from "../../components/general/Button";
import { LoadingSpinner } from "../../components/general/LoadingSpinner";
import { ServerErrorState } from "../../components/general/ServerErrorState";
import { FormCard } from "../../components/forms/FormCard";
import { InputField } from "../../components/forms/InputField";
import { PageStack } from "../../components/info/PageStack";
import { DetailsCard } from "../../components/info/DetailsCard";

export const CitizenDeletePage = () => {
  const location = useLocation();
  const incomingId = (location.state as { id?: string } | null)?.id ?? "";

  const [searchDto, setSearchDto] = useState<CitizenFetchRequestDTO | null>(
    incomingId ? { nationalId: incomingId } : null,
  );

  const {
    citizen,
    isFetchingCitizen,
    isFetchCitizenError,
    fetchCitizenError,
    refetchCitizen,
  } = useCitizen(searchDto);

  const { deleteCitizen, isDeletingCitizen } = useCitizenMutations();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CitizenFetchRequestDTO>({
    resolver: zodResolver(fetchCitizenFormSchema),
    defaultValues: {
      nationalId: incomingId,
    },
  });

  const onSearchSubmit = (data: CitizenFetchRequestDTO) => {
    if (data.nationalId === searchDto?.nationalId) {
      refetchCitizen();
    } else {
      setSearchDto(data);
    }
  };

  return (
    <PageStack maxWidth="lg">
      <MainPageHeader
        title="Delete Citizen"
        subtitle="Republic of Lebanon — Remove Civil Record"
      />

      <FormCard title="Find Citizen" maxWidth="lg">
        <form onSubmit={handleSubmit(onSearchSubmit)}>
          <InputField
            label="National ID"
            type="text"
            placeholder="Enter National ID"
            disabled={isFetchingCitizen}
            error={errors.nationalId?.message}
            {...register("nationalId")}
          />

          <Button
            type="submit"
            label={isFetchingCitizen ? "Searching..." : "Search"}
            color="green"
            size="md"
            isLoading={isFetchingCitizen}
          />
        </form>
      </FormCard>

      {isFetchingCitizen && (
        <LoadingSpinner fullScreen={false} label="Searching citizen..." />
      )}

      {isFetchCitizenError && (
        <ServerErrorState
          error={fetchCitizenError}
          fullScreen={false}
          onRetry={refetchCitizen}
        />
      )}

      {citizen && !isFetchingCitizen && !isFetchCitizenError && (
        <DetailsCard
          title="Citizen Record"
          subtitle={citizen.nationalId}
          rows={[
            { label: "Record ID", value: citizen.id },
            { label: "National ID", value: citizen.nationalId },
            { label: "First Name", value: citizen.firstName },
            { label: "Last Name", value: citizen.lastName },
            { label: "Date of Birth", value: citizen.dateOfBirth },
            {
              label: "Governorate",
              value:
                GOVERNORATE_NAMES[citizen.governorate] ?? citizen.governorate,
            },
            {
              label: "Gender",
              value: citizen.gender === "M" ? "Male" : "Female",
            },
          ]}
          action={
            <Button
              label={isDeletingCitizen ? "Deleting..." : "Delete Citizen"}
              color="red"
              size="md"
              isLoading={isDeletingCitizen}
              onClick={() =>
                deleteCitizen(
                  { nationalId: citizen.nationalId },
                  { onSuccess: () => setSearchDto(null) },
                )
              }
            />
          }
        />
      )}
    </PageStack>
  );
};
