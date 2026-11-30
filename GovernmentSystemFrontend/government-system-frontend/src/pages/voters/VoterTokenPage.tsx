import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { voterFormSchema } from "../../schemas/voter.schemas";
import type { VoterRequestDTO } from "../../types/voter.types";
import { GOVERNORATE_NAMES } from "../../types/citizen.types";
import { useVoter, useVoterMutations } from "../../hooks/useVoters";
import { MainPageHeader } from "../../components/general/MainPageHeader";
import { Button } from "../../components/general/Button";
import { LoadingSpinner } from "../../components/general/LoadingSpinner";
import { ServerErrorState } from "../../components/general/ServerErrorState";
import { FormCard } from "../../components/forms/FormCard";
import { InputField } from "../../components/forms/InputField";
import { PageStack } from "../../components/info/PageStack";
import { DetailsCard } from "../../components/info/DetailsCard";

export const VoterTokenPage = () => {
  const location = useLocation();
  const incomingId = (location.state as { id?: string } | null)?.id ?? "";

  const [searchDto, setSearchDto] = useState<VoterRequestDTO | null>(
    incomingId ? { nationalId: incomingId } : null,
  );

  const {
    voter,
    isFetchingVoter,
    isFetchVoterError,
    fetchVoterError,
    refetchVoter,
  } = useVoter(searchDto);

  const { regenerateVotingToken, isRegeneratingVotingToken } =
    useVoterMutations();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VoterRequestDTO>({
    resolver: zodResolver(voterFormSchema),
    defaultValues: {
      nationalId: incomingId,
    },
  });

  const onSearchSubmit = (data: VoterRequestDTO) => {
    if (data.nationalId === searchDto?.nationalId) {
      refetchVoter();
    } else {
      setSearchDto(data);
    }
  };

  return (
    <PageStack maxWidth="lg">
      <MainPageHeader
        title="Voting Token"
        subtitle="Republic of Lebanon — Regenerate Voting Token"
      />

      <FormCard title="Find Voter" maxWidth="lg">
        <form onSubmit={handleSubmit(onSearchSubmit)}>
          <InputField
            label="National ID"
            type="text"
            placeholder="Enter National ID"
            disabled={isFetchingVoter}
            error={errors.nationalId?.message}
            {...register("nationalId")}
          />

          <Button
            type="submit"
            label={isFetchingVoter ? "Searching..." : "Search"}
            color="green"
            size="md"
            isLoading={isFetchingVoter}
          />
        </form>
      </FormCard>

      {isFetchingVoter && (
        <LoadingSpinner fullScreen={false} label="Searching voter..." />
      )}

      {isFetchVoterError && (
        <ServerErrorState
          error={fetchVoterError}
          fullScreen={false}
          onRetry={refetchVoter}
        />
      )}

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
