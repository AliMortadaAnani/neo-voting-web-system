import { GOVERNORATE_NAMES } from "../../types/citizen.types";
import { useVoter, useVoterMutations } from "../../hooks/useVoters";
import { useNationalIdSearch } from "../../hooks/useUtils";
import { MainPageHeader } from "../../components/general/MainPageHeader";
import { Button } from "../../components/general/Button";
import { LoadingSpinner } from "../../components/general/LoadingSpinner";
import { ServerErrorState } from "../../components/general/ServerErrorState";
import { NationalIdFormCard } from "../../components/forms/NationalIdFormCard";
import { PageStack } from "../../components/info/PageStack";
import { DetailsCard } from "../../components/info/DetailsCard";

export const VoterTokenPage = () => {
  const { incomingId, searchDto, handleSearch } = useNationalIdSearch();

  const { voter, isFetchingVoter, isFetchVoterError, fetchVoterError } =
    useVoter(searchDto);

  const { regenerateVotingToken, isRegeneratingVotingToken } =
    useVoterMutations();

  return (
    <PageStack maxWidth="lg">
      <MainPageHeader
        title="Generate Voting Token"
        subtitle="Generate a new voting token for an enrolled voter in the system"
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
            { label: "National ID", value: voter.nationalId },
            { label: "First Name", value: voter.firstName },
            { label: "Last Name", value: voter.lastName },
            {
              label: "Governorate",
              value: GOVERNORATE_NAMES[voter.governorate] ?? voter.governorate,
            },
            { label: "Current Voting Token", value: voter.votingToken },
          ]}
          action={
            <Button
              label={
                isRegeneratingVotingToken
                  ? "Generating..."
                  : "Generate New Token"
              }
              color="green"
              size="md"
              isLoading={isRegeneratingVotingToken}
              onClick={() =>
                regenerateVotingToken({ nationalId: voter.nationalId })
              }
            />
          }
        />
      )}
    </PageStack>
  );
};
