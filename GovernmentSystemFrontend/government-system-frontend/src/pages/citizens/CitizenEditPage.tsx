import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  fetchCitizenFormSchema,
  updateCitizenFormSchema,
} from "../../schemas/citizen.schemas";
import {
  GENDER_OPTIONS,
  GOVERNORATE_OPTIONS,
  type CitizenFetchRequestDTO,
  type CitizenResponseDTO,
  type CitizenUpdateRequestDTO,
} from "../../types/citizen.types";
import { useCitizen, useCitizenMutations } from "../../hooks/useCitizens";
import { MainPageHeader } from "../../components/general/MainPageHeader";
import { Button } from "../../components/general/Button";
import { LoadingSpinner } from "../../components/general/LoadingSpinner";
import { ServerErrorState } from "../../components/general/ServerErrorState";
import { FormCard } from "../../components/forms/FormCard";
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

  const { updateCitizen, isUpdatingCitizen } = useCitizenMutations();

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
        title="Update Citizen"
        subtitle="Republic of Lebanon — Modify Civil Record"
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
        <LoadingSpinner fullScreen={false} label="Loading citizen..." />
      )}

      {isFetchCitizenError && (
        <ServerErrorState
          error={fetchCitizenError}
          fullScreen={false}
          onRetry={refetchCitizen}
        />
      )}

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
