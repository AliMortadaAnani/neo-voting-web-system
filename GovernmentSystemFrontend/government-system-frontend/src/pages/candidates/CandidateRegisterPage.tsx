import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { candidateFormSchema } from "../../schemas/candidate.schemas";
import type { CandidateRequestDTO } from "../../types/candidate.types";
import { GOVERNORATE_NAMES } from "../../types/citizen.types";
import { useCandidateMutations } from "../../hooks/useCandidates";
import { MainPageHeader } from "../../components/general/MainPageHeader";
import { Button } from "../../components/general/Button";
import { FormCard } from "../../components/forms/FormCard";
import { InputField } from "../../components/forms/InputField";
import { PageStack } from "../../components/info/PageStack";
import { DetailsCard } from "../../components/info/DetailsCard";

export const CandidateRegisterPage = () => {
  const { addCandidate, isAddingCandidate, addCandidateResponse } =
    useCandidateMutations();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CandidateRequestDTO>({
    resolver: zodResolver(candidateFormSchema),
    defaultValues: {
      nationalId: "",
    },
  });

  const onSubmit = (data: CandidateRequestDTO) => {
    addCandidate(data);
  };

  return (
    <PageStack maxWidth="lg">
      <MainPageHeader
        title="Nominate Candidate"
        subtitle="Republic of Lebanon — Candidate Registration"
      />

      <FormCard title="Nominate Citizen as Candidate" maxWidth="lg">
        <form onSubmit={handleSubmit(onSubmit)}>
          <InputField
            label="National ID"
            type="text"
            placeholder="Enter National ID"
            disabled={isAddingCandidate}
            error={errors.nationalId?.message}
            {...register("nationalId")}
          />

          <Button
            type="submit"
            label={isAddingCandidate ? "Registering..." : "Register Candidate"}
            color="green"
            size="md"
            isLoading={isAddingCandidate}
          />
        </form>
      </FormCard>

      {addCandidateResponse && (
        <DetailsCard
          title="Nominated Candidate"
          subtitle={addCandidateResponse.nationalId}
          rows={[
            { label: "Candidate ID", value: addCandidateResponse.id },
            { label: "National ID", value: addCandidateResponse.nationalId },
            { label: "First Name", value: addCandidateResponse.firstName },
            { label: "Last Name", value: addCandidateResponse.lastName },
            {
              label: "Governorate",
              value:
                GOVERNORATE_NAMES[addCandidateResponse.governorate] ??
                addCandidateResponse.governorate,
            },
            {
              label: "Nomination Token",
              value: addCandidateResponse.nominationToken,
            },
          ]}
        />
      )}
    </PageStack>
  );
};
