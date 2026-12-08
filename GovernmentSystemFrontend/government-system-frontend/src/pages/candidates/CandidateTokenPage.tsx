import { GOVERNORATE_NAMES } from "../../types/citizen.types";
import { useCandidate, useCandidateMutations } from "../../hooks/useCandidates";
import { useNationalIdSearch } from "../../hooks/useUtils";
import { MainPageHeader } from "../../components/general/MainPageHeader";
import { Button } from "../../components/general/Button";
import { LoadingSpinner } from "../../components/general/LoadingSpinner";
import { ServerErrorState } from "../../components/general/ServerErrorState";
import { NationalIdFormCard } from "../../components/forms/NationalIdFormCard";
import { PageStack } from "../../components/info/PageStack";
import { DetailsCard } from "../../components/info/DetailsCard";

export const CandidateTokenPage = () => {
  const { incomingId, searchDto, handleSearch } = useNationalIdSearch();

  const {
    candidate,
    isFetchingCandidate,
    isFetchCandidateError,
    fetchCandidateError,
  } = useCandidate(searchDto);

  const { regenerateNominationToken, isRegeneratingNominationToken } =
    useCandidateMutations();

  return (
    <PageStack maxWidth="lg">
      <MainPageHeader
        title="Generate Nomination Token"
        subtitle="Generate a new nomination token for an enrolled candidate in the system"
      />

      <NationalIdFormCard
        title="Find Candidate"
        defaultNationalId={incomingId}
        isSubmitting={isFetchingCandidate}
        onSubmit={(data) => handleSearch(data)}
      />

      {isFetchingCandidate && (
        <LoadingSpinner fullScreen={false} label="Searching candidate..." />
      )}

      {isFetchCandidateError && (
        <ServerErrorState error={fetchCandidateError} />
      )}

      {candidate && !isFetchingCandidate && !isFetchCandidateError && (
        <DetailsCard
          title="Candidate Record"
          subtitle={candidate.nationalId}
          rows={[
            { label: "Candidate ID", value: candidate.id },
            { label: "National ID", value: candidate.nationalId },
            { label: "First Name", value: candidate.firstName },
            { label: "Last Name", value: candidate.lastName },
            {
              label: "Governorate",
              value:
                GOVERNORATE_NAMES[candidate.governorate] ??
                candidate.governorate,
            },
            {
              label: "Current Nomination Token",
              value: candidate.nominationToken,
            },
          ]}
          action={
            <Button
              label={
                isRegeneratingNominationToken
                  ? "Generating..."
                  : "Generate New Token"
              }
              color="green"
              size="md"
              isLoading={isRegeneratingNominationToken}
              onClick={() =>
                regenerateNominationToken({ nationalId: candidate.nationalId })
              }
            />
          }
        />
      )}
    </PageStack>
  );
};
