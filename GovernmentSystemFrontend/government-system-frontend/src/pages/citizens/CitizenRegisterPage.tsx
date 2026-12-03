import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createCitizenFormSchema } from "../../schemas/citizen.schemas";
import {
  GENDER_OPTIONS,
  GOVERNORATE_NAMES,
  GOVERNORATE_OPTIONS,
  type CitizenCreateRequestDTO,
} from "../../types/citizen.types";
import { useCitizenMutations } from "../../hooks/useCitizens";
import { MainPageHeader } from "../../components/general/MainPageHeader";
import { Button } from "../../components/general/Button";
import { FormCard } from "../../components/forms/FormCard";
import { InputField } from "../../components/forms/InputField";
import { DateField } from "../../components/forms/DateField";
import { SelectField } from "../../components/forms/SelectField";
import { PageStack } from "../../components/info/PageStack";
import { DetailsCard } from "../../components/info/DetailsCard";

export const CitizenRegisterPage = () => {
  const { createCitizen, isCreatingCitizen, createCitizenResponse } =
    useCitizenMutations();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CitizenCreateRequestDTO>({
    resolver: zodResolver(createCitizenFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      dateOfBirth: "",
      gender: "",
      governorate: "" as unknown as number,
    },
  });

  const onSubmit = (data: CitizenCreateRequestDTO) => {
    createCitizen(data);
  };

  return (
    <PageStack maxWidth="lg">
      <MainPageHeader
        title="Register Citizen"
        subtitle="Republic of Lebanon — New Civil Record"
      />

      <FormCard title="Citizen Information" maxWidth="lg">
        <form onSubmit={handleSubmit(onSubmit)}>
          <InputField
            label="First Name"
            type="text"
            placeholder="Enter first name"
            disabled={isCreatingCitizen}
            error={errors.firstName?.message}
            {...register("firstName")}
          />

          <InputField
            label="Last Name"
            type="text"
            placeholder="Enter last name"
            disabled={isCreatingCitizen}
            error={errors.lastName?.message}
            {...register("lastName")}
          />

          <DateField
            showTime={false}
            label="Date of Birth"
            disabled={isCreatingCitizen}
            error={errors.dateOfBirth?.message}
            {...register("dateOfBirth")}
          />

          <SelectField
            label="Gender"
            placeholder="Select gender"
            options={GENDER_OPTIONS}
            disabled={isCreatingCitizen}
            error={errors.gender?.message}
            {...register("gender")}
          />

          <SelectField
            label="Governorate"
            placeholder="Select governorate"
            options={GOVERNORATE_OPTIONS}
            disabled={isCreatingCitizen}
            error={errors.governorate?.message}
            {...register("governorate", { valueAsNumber: true })}
          />

          <Button
            type="submit"
            label={isCreatingCitizen ? "Registering..." : "Register Citizen"}
            color="green"
            size="md"
            isLoading={isCreatingCitizen}
          />
        </form>
      </FormCard>

      {createCitizenResponse && (
        <DetailsCard
          title="Registered Citizen"
          subtitle={createCitizenResponse.nationalId}
          rows={[
            { label: "National ID", value: createCitizenResponse.nationalId },
            { label: "First Name", value: createCitizenResponse.firstName },
            { label: "Last Name", value: createCitizenResponse.lastName },
            {
              label: "Date of Birth",
              value: createCitizenResponse.dateOfBirth,
            },
            {
              label: "Governorate",
              value:
                GOVERNORATE_NAMES[createCitizenResponse.governorate] ??
                createCitizenResponse.governorate,
            },
            {
              label: "Gender",
              value: createCitizenResponse.gender === "M" ? "Male" : "Female",
            },
          ]}
        />
      )}
    </PageStack>
  );
};
