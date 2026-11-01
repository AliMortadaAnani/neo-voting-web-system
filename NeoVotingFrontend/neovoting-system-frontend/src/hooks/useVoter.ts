import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import type { AppError } from "../api/api";
import type {
  ElectionVoteLogResponseDTO,
  PollVoteLogResponseDTO,
  VoterCastElectionRequestDTO,
  VoterCastPollRequestDTO,
} from "../types/voter.types";
import {
  castVoteInElection,
  castVoteInPoll,
  checkVoteInElection,
  checkVoteInPoll,
} from "../services/voter.services";
import { generalKeys } from "./useGeneral";

// --- Query Key Factory ---
export const voterKeys = {
  all: ["voter"] as const,
  electionVoteStatus: (electionId: number) =>
    [...voterKeys.all, "election-vote-status", electionId] as const,
  pollVoteStatus: (pollId: number) =>
    [...voterKeys.all, "poll-vote-status", pollId] as const,
};

// --- Check Vote Queries ---

export const useCheckElectionVote = (electionId: number) => {
  console.log(`[useVoter] Checking vote status in election ${electionId}`);
  const {
    data: hasVoted,
    isLoading: isCheckingVote,
    isError: isCheckVoteError,
    error: checkVoteError,
  } = useQuery<boolean, AppError>({
    queryKey: voterKeys.electionVoteStatus(electionId),
    queryFn: () => checkVoteInElection(electionId),
    enabled: electionId > 0,
    staleTime: 1000 * 60,
  });

  return {
    hasVoted: hasVoted ?? false,
    isCheckingVote,
    isCheckVoteError,
    checkVoteError,
  };
};

export const useCheckPollVote = (pollId: number) => {
  console.log(`[useVoter] Checking vote status in poll ${pollId}`);
  const {
    data: hasVoted,
    isLoading: isCheckingVote,
    isError: isCheckVoteError,
    error: checkVoteError,
  } = useQuery<boolean, AppError>({
    queryKey: voterKeys.pollVoteStatus(pollId),
    queryFn: () => checkVoteInPoll(pollId),
    enabled: pollId > 0,
    staleTime: 1000 * 60,
  });

  return {
    hasVoted: hasVoted ?? false,
    isCheckingVote,
    isCheckVoteError,
    checkVoteError,
  };
};

// --- Voting Mutations ---

export const useVoterMutations = () => {
  const queryClient = useQueryClient();

  const castElectionVoteMutation = useMutation<
    ElectionVoteLogResponseDTO,
    AppError,
    { electionId: number; dto: VoterCastElectionRequestDTO }
  >({
    mutationFn: ({ electionId, dto }) => castVoteInElection(electionId, dto),
    onSuccess: (_, variables) => {
      // Mark as voted in cache immediately
      queryClient.setQueryData(
        voterKeys.electionVoteStatus(variables.electionId),
        true,
      );
      // Invalidate election vote logs and results
      queryClient.invalidateQueries({ queryKey: generalKeys.elections() });
      toast.success("Election vote cast successfully!");
      console.log("[useVoter] Vote cast in election:", variables.electionId);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to cast election vote");
      console.error("[useVoter] Failed to cast election vote:", error);
    },
  });

  const castPollVoteMutation = useMutation<
    PollVoteLogResponseDTO,
    AppError,
    { pollId: number; dto: VoterCastPollRequestDTO }
  >({
    mutationFn: ({ pollId, dto }) => castVoteInPoll(pollId, dto),
    onSuccess: (_, variables) => {
      // Mark as voted in cache immediately
      queryClient.setQueryData(
        voterKeys.pollVoteStatus(variables.pollId),
        true,
      );
      // Invalidate poll vote logs and results
      queryClient.invalidateQueries({ queryKey: generalKeys.polls() });
      toast.success("Poll vote cast successfully!");
      console.log("[useVoter] Vote cast in poll:", variables.pollId);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to cast poll vote");
      console.error("[useVoter] Failed to cast poll vote:", error);
    },
  });

  return {
    castElectionVote: castElectionVoteMutation.mutate,
    isCastingElectionVote: castElectionVoteMutation.isPending,
    castElectionVoteError: castElectionVoteMutation.error,
    castElectionVoteResponse: castElectionVoteMutation.data,

    castPollVote: castPollVoteMutation.mutate,
    isCastingPollVote: castPollVoteMutation.isPending,
    castPollVoteError: castPollVoteMutation.error,
    castPollVoteResponse: castPollVoteMutation.data,
  };
};
