import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { candidateFormSchema } from "../../schemas/candidate.schemas";
import type { CandidateRequestDTO } from "../../types/candidate.types";
import { GOVERNORATE_NAMES } from "../../types/citizen.types";
import { useCandidate, useCandidateMutations } from "../../hooks/useCandidates";
import { MainPageHeader } from "../../components/general/MainPageHeader";
import { Button } from "../../components/general/Button";
import { LoadingSpinner } from "../../components/general/LoadingSpinner";
import { ServerErrorState } from "../../components/general/ServerErrorState";
import { FormCard } from "../../components/forms/FormCard";
import { InputField } from "../../components/forms/InputField";
import { PageStack } from "../../components/info/PageStack";
import { DetailsCard } from "../../components/info/DetailsCard";

export const CandidateTokenPage = () => {
  const location = useLocation();
  const incomingId = (location.state as { id?: string } | null)?.id ?? "";

  const [searchDto, setSearchDto] = useState<CandidateRequestDTO | null>(
    incomingId ? { nationalId: incomingId } : null,
  );

  const {
    candidate,
    isFetchingCandidate,
    isFetchCandidateError,
    fetchCandidateError,
    refetchCandidate,
  } = useCandidate(searchDto);

  const {
    regenerateNominationToken,
    isRegeneratingNominationToken,
  } = useCandidateMutations();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CandidateRequestDTO>({
    resolver: zodResolver(candidateFormSchema),
    defaultValues: {
      nationalId: incomingId,
    },
  });

  const onSearchSubmit = (data: CandidateRequestDTO) => {
    if (data.nationalId === searchDto?.nationalId) {
      refetchCandidate();
    } else {
      setSearchDto(data);
    }
  };

  return (
    <PageStack maxWidth="lg">
      <MainPageHeader
        title="Nomination Token"
        subtitle="Republic of Lebanon — Regenerate Nomination Token"
      />

      <FormCard title="Find Candidate" maxWidth="lg">
        <form onSubmit={handleSubmit(onSearchSubmit)}>
          <InputField
            label="National ID"
            type="text"
            placeholder="Enter National ID"
            disabled={isFetchingCandidate}
            error={errors.nationalId?.message}
            {...register("nationalId")}
          />

          <Button
            type="submit"
            label={isFetchingCandidate ? "Searching..." : "Search"}
            color="green"
            size="md"
            isLoading={isFetchingCandidate}
          />
        </form>
      </FormCard>

      {isFetchingCandidate && (
        <LoadingSpinner fullScreen={false} label="Searching candidate..." />
      )}

      {isFetchCandidateError && (
        <ServerErrorState
          error={fetchCandidateError}
          fullScreen={false}
          onRetry={refetchCandidate}
        />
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
