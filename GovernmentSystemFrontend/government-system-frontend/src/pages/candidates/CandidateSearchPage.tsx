import { GOVERNORATE_NAMES } from "../../types/citizen.types";
import { useCandidate } from "../../hooks/useCandidates";
import { useNationalIdSearch } from "../../hooks/useUtils";
import { MainPageHeader } from "../../components/general/MainPageHeader";
import { LoadingSpinner } from "../../components/general/LoadingSpinner";
import { ServerErrorState } from "../../components/general/ServerErrorState";
import { NationalIdFormCard } from "../../components/forms/NationalIdFormCard";
import { PageStack } from "../../components/info/PageStack";
import { DetailsCard } from "../../components/info/DetailsCard";

export const CandidateSearchPage = () => {
  const { incomingId, searchDto, handleSearch } = useNationalIdSearch();

  const {
    candidate,
    isFetchingCandidate,
    isFetchCandidateError,
    fetchCandidateError,
  } = useCandidate(searchDto);

  return (
    <PageStack maxWidth="lg">
      <MainPageHeader
        title="Search Candidate Record"
        subtitle="Search and view candidate details in the system"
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
            { label: "Citizen ID", value: candidate.citizenId },
            { label: "National ID", value: candidate.nationalId },
            { label: "First Name", value: candidate.firstName },
            { label: "Last Name", value: candidate.lastName },
            { label: "Date of Birth", value: candidate.dateOfBirth },
            {
              label: "Governorate",
              value:
                GOVERNORATE_NAMES[candidate.governorate] ??
                candidate.governorate,
            },
            {
              label: "Gender",
              value: candidate.gender === "M" ? "Male" : "Female",
            },
            { label: "Nomination Token", value: candidate.nominationToken },
          ]}
        />
      )}
    </PageStack>
  );
};
