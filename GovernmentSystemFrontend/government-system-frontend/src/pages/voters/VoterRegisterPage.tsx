import { GOVERNORATE_NAMES } from "../../types/citizen.types";
import { useVoterMutations } from "../../hooks/useVoters";
import { MainPageHeader } from "../../components/general/MainPageHeader";
import { NationalIdFormCard } from "../../components/forms/NationalIdFormCard";
import { PageStack } from "../../components/info/PageStack";
import { DetailsCard } from "../../components/info/DetailsCard";

export const VoterRegisterPage = () => {
  const { addVoter, isAddingVoter, addVoterResponse } = useVoterMutations();

  return (
    <PageStack maxWidth="lg">
      <MainPageHeader
        title="Enroll Voter"
        subtitle="Register new voter in the system"
      />

      <NationalIdFormCard
        title="Register Citizen as Voter"
        submitLabel="Register Voter"
        loadingLabel="Registering..."
        isSubmitting={isAddingVoter}
        onSubmit={addVoter}
      />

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
