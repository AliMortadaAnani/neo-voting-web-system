import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { voterFormSchema } from "../../schemas/voter.schemas";
import type { VoterRequestDTO } from "../../types/voter.types";
import { GOVERNORATE_NAMES } from "../../types/citizen.types";
import { useVoterMutations } from "../../hooks/useVoters";
import { MainPageHeader } from "../../components/general/MainPageHeader";
import { Button } from "../../components/general/Button";
import { FormCard } from "../../components/forms/FormCard";
import { InputField } from "../../components/forms/InputField";
import { PageStack } from "../../components/info/PageStack";
import { DetailsCard } from "../../components/info/DetailsCard";

export const VoterRegisterPage = () => {
  const { addVoter, isAddingVoter, addVoterResponse } = useVoterMutations();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VoterRequestDTO>({
    resolver: zodResolver(voterFormSchema),
    defaultValues: {
      nationalId: "",
    },
  });

  const onSubmit = (data: VoterRequestDTO) => {
    addVoter(data);
  };

  return (
    <PageStack maxWidth="lg">
      <MainPageHeader
        title="Enroll Voter"
        subtitle="Republic of Lebanon — Voter Registration"
      />

      <FormCard title="Register Citizen as Voter" maxWidth="lg">
        <form onSubmit={handleSubmit(onSubmit)}>
          <InputField
            label="National ID"
            type="text"
            placeholder="Enter National ID"
            disabled={isAddingVoter}
            error={errors.nationalId?.message}
            {...register("nationalId")}
          />

          <Button
            type="submit"
            label={isAddingVoter ? "Registering..." : "Register Voter"}
            color="green"
            size="md"
            isLoading={isAddingVoter}
          />
        </form>
      </FormCard>

      {addVoterResponse && (
        <DetailsCard
          title="Enrolled Voter"
          subtitle={addVoterResponse.nationalId}
          rows={[
            { label: "Voter ID", value: addVoterResponse.id },
            { label: "National ID", value: addVoterResponse.nationalId },
            { label: "First Name", value: addVoterResponse.firstName },
            { label: "Last Name", value: addVoterResponse.lastName },
            {
              label: "Governorate",
              value:
                GOVERNORATE_NAMES[addVoterResponse.governorate] ??
                addVoterResponse.governorate,
            },
            { label: "Voting Token", value: addVoterResponse.votingToken },
          ]}
        />
      )}
    </PageStack>
  );
};
