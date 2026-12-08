import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateCitizenFormSchema } from "../../schemas/citizen.schemas";
import {
  GENDER_OPTIONS,
  GOVERNORATE_OPTIONS,
  type CitizenResponseDTO,
  type CitizenUpdateRequestDTO,
} from "../../types/citizen.types";
import { useCitizen, useCitizenMutations } from "../../hooks/useCitizens";
import { useNationalIdSearch } from "../../hooks/useUtils";
import { MainPageHeader } from "../../components/general/MainPageHeader";
import { Button } from "../../components/general/Button";
import { LoadingSpinner } from "../../components/general/LoadingSpinner";
import { ServerErrorState } from "../../components/general/ServerErrorState";
import { FormCard } from "../../components/forms/FormCard";
import { NationalIdFormCard } from "../../components/forms/NationalIdFormCard";
import { InputField } from "../../components/forms/InputField";
import { DateField } from "../../components/forms/DateField";
import { SelectField } from "../../components/forms/SelectField";
import { PageStack } from "../../components/info/PageStack";

type CitizenUpdateFormProps = {
  citizen: CitizenResponseDTO;
  isUpdating: boolean;
  onSubmit: (data: CitizenUpdateRequestDTO) => void;
};

const CitizenUpdateForm = ({
  citizen,
  isUpdating,
  onSubmit,
}: CitizenUpdateFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CitizenUpdateRequestDTO>({
    resolver: zodResolver(updateCitizenFormSchema),
    defaultValues: {
      nationalId: citizen.nationalId,
      firstName: citizen.firstName,
      lastName: citizen.lastName,
      dateOfBirth: citizen.dateOfBirth,
      governorate: citizen.governorate,
      gender: citizen.gender,
    },
  });

  return (
    <FormCard
      title="Update Citizen Details"
      subtitle={citizen.nationalId}
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <InputField
          label="National ID"
          type="text"
          readOnly
          error={errors.nationalId?.message}
          {...register("nationalId")}
        />

        <InputField
          label="First Name"
          type="text"
          disabled={isUpdating}
          error={errors.firstName?.message}
          {...register("firstName")}
        />

        <InputField
          label="Last Name"
          type="text"
          disabled={isUpdating}
          error={errors.lastName?.message}
          {...register("lastName")}
        />

        <DateField
          label="Date of Birth"
          disabled={isUpdating}
          error={errors.dateOfBirth?.message}
          {...register("dateOfBirth")}
        />

        <SelectField
          label="Gender"
          options={GENDER_OPTIONS}
          disabled={isUpdating}
          error={errors.gender?.message}
          {...register("gender")}
        />

        <SelectField
          label="Governorate"
          options={GOVERNORATE_OPTIONS}
          disabled={isUpdating}
          error={errors.governorate?.message}
          {...register("governorate", { valueAsNumber: true })}
        />

        <Button
          type="submit"
          label={isUpdating ? "Updating..." : "Update Citizen"}
          color="green"
          size="md"
          isLoading={isUpdating}
        />
      </form>
    </FormCard>
  );
};

export const CitizenEditPage = () => {
  const { incomingId, searchDto, handleSearch } = useNationalIdSearch();

  const { citizen, isFetchingCitizen, isFetchCitizenError, fetchCitizenError } =
    useCitizen(searchDto);

  const { updateCitizen, isUpdatingCitizen } = useCitizenMutations();

  return (
    <PageStack maxWidth="lg">
      <MainPageHeader
        title="Update Citizen Details"
        subtitle="Update citizen details in the system"
      />

      <NationalIdFormCard
        title="Find Citizen"
        defaultNationalId={incomingId}
        isSubmitting={isFetchingCitizen}
        onSubmit={(data) => handleSearch(data)}
      />

      {isFetchingCitizen && (
        <LoadingSpinner fullScreen={false} label="Loading citizen..." />
      )}

      {isFetchCitizenError && <ServerErrorState error={fetchCitizenError} />}

      {citizen && !isFetchingCitizen && !isFetchCitizenError && (
        <CitizenUpdateForm
          key={citizen.nationalId}
          citizen={citizen}
          isUpdating={isUpdatingCitizen}
          onSubmit={(data) => updateCitizen(data)}
        />
      )}
    </PageStack>
  );
};
