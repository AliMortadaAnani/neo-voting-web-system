import { GOVERNORATE_NAMES } from "../../types/citizen.types";
import { useVoter } from "../../hooks/useVoters";
import { useNationalIdSearch } from "../../hooks/useUtils";
import { MainPageHeader } from "../../components/general/MainPageHeader";
import { LoadingSpinner } from "../../components/general/LoadingSpinner";
import { ServerErrorState } from "../../components/general/ServerErrorState";
import { NationalIdFormCard } from "../../components/forms/NationalIdFormCard";
import { PageStack } from "../../components/info/PageStack";
import { DetailsCard } from "../../components/info/DetailsCard";

export const VoterSearchPage = () => {
  const { incomingId, searchDto, handleSearch } = useNationalIdSearch();

  const { voter, isFetchingVoter, isFetchVoterError, fetchVoterError } =
    useVoter(searchDto);

  return (
    <PageStack maxWidth="lg">
      <MainPageHeader
        title="Search Voter Record"
        subtitle="Search and view voter details in the system"
      />

      <NationalIdFormCard
        title="Find Voter"
        defaultNationalId={incomingId}
        isSubmitting={isFetchingVoter}
        onSubmit={(data) => handleSearch(data)}
      />

      {isFetchingVoter && (
        <LoadingSpinner fullScreen={false} label="Searching voter..." />
      )}

      {isFetchVoterError && <ServerErrorState error={fetchVoterError} />}

      {voter && !isFetchingVoter && !isFetchVoterError && (
        <DetailsCard
          title="Voter Record"
          subtitle={voter.nationalId}
          rows={[
            { label: "Voter ID", value: voter.id },
            { label: "Citizen ID", value: voter.citizenId },
            { label: "National ID", value: voter.nationalId },
            { label: "First Name", value: voter.firstName },
            { label: "Last Name", value: voter.lastName },
            { label: "Date of Birth", value: voter.dateOfBirth },
            {
              label: "Governorate",
              value: GOVERNORATE_NAMES[voter.governorate] ?? voter.governorate,
            },
            {
              label: "Gender",
              value: voter.gender === "M" ? "Male" : "Female",
            },
            { label: "Voting Token", value: voter.votingToken },
          ]}
        />
      )}
    </PageStack>
  );
};
