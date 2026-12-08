import { GOVERNORATE_NAMES } from "../../types/citizen.types";
import { useCandidateMutations } from "../../hooks/useCandidates";
import { MainPageHeader } from "../../components/general/MainPageHeader";
import { NationalIdFormCard } from "../../components/forms/NationalIdFormCard";
import { PageStack } from "../../components/info/PageStack";
import { DetailsCard } from "../../components/info/DetailsCard";

export const CandidateRegisterPage = () => {
  const { addCandidate, isAddingCandidate, addCandidateResponse } =
    useCandidateMutations();

  return (
    <PageStack maxWidth="lg">
      <MainPageHeader
        title="Enroll Candidate"
        subtitle="Enroll new candidate in the system"
      />

      <NationalIdFormCard
        title="Nominate Citizen as Candidate"
        submitLabel="Register Candidate"
        loadingLabel="Registering..."
        isSubmitting={isAddingCandidate}
        onSubmit={addCandidate}
      />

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
