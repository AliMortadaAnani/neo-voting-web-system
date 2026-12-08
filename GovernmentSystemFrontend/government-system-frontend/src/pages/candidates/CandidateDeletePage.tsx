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

export const CandidateDeletePage = () => {
  const { incomingId, searchDto, handleSearch, clearSearch } =
    useNationalIdSearch();

  const {
    candidate,
    isFetchingCandidate,
    isFetchCandidateError,
    fetchCandidateError,
  } = useCandidate(searchDto);

  const { deleteCandidate, isDeletingCandidate } = useCandidateMutations();

  return (
    <PageStack maxWidth="lg">
      <MainPageHeader
        title="Delete Candidate Record"
        subtitle="Remove candidate record from the system"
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
            { label: "Nomination Token", value: candidate.nominationToken },
          ]}
          action={
            <Button
              label={isDeletingCandidate ? "Deleting..." : "Delete Candidate"}
              color="red"
              size="md"
              isLoading={isDeletingCandidate}
              onClick={() =>
                deleteCandidate(
                  { nationalId: candidate.nationalId },
                  { onSuccess: clearSearch },
                )
              }
            />
          }
        />
      )}
    </PageStack>
  );
};
