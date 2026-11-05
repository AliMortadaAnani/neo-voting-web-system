import { useQuery, keepPreviousData } from "@tanstack/react-query";
import type { AppError } from "../api/api";
import type {
  ElectionResponseDTO,
  PagedResult,
  PollResponseDTO,
} from "../types/admin.types";
import type { CandidateProfileResponseDTO } from "../types/candidate.types";
import type {
  ElectionVoteLogResponseDTO,
  PollVoteLogResponseDTO,
} from "../types/voter.types";
import {
  getActiveElection,
  getActivePoll,
  getPagedElections,
  getPagedPolls,
  getCandidateProfile,
  getPagedNominatedCandidates,
  getPagedElectionVoteLogs,
  getPagedPollVoteLogs,
  getPollResults,
  getPagedCandidateResultsForElection,
} from "../services/general.services";

// --- Query Key Factory (Flat & Direct) ---
export const generalKeys = {
  // Active items
  activeElection: () => ["general", "elections", "active"] as const,
  activePoll: () => ["general", "polls", "active"] as const,

  // Whole lists (invalidation targets)
  electionsLists: () => ["general", "elections", "list"] as const,
  pollsLists: () => ["general", "polls", "list"] as const,

  // Paged lists (cache keys)
  electionsList: (page: number, pageSize: number) =>
    ["general", "elections", "list", { page, pageSize }] as const,
  pollsList: (page: number, pageSize: number) =>
    ["general", "polls", "list", { page, pageSize }] as const,

  // Single candidate profile
  candidateProfile: (electionId: number, candidateId: number) =>
    ["general", "candidate-profile", electionId, candidateId] as const,

  // Nominated candidates: invalidation target (all pages) & query cache key
  nominatedCandidatesByElection: (electionId: number) =>
    ["general", "nominated-candidates", electionId] as const,
  nominatedCandidates: (
    electionId: number,
    pageNumber: number,
    pageSize: number,
  ) =>
    [
      "general",
      "nominated-candidates",
      electionId,
      { pageNumber, pageSize },
    ] as const,

  // Election vote logs: invalidation target (all pages) & query cache key
  electionVoteLogsByElection: (electionId: number) =>
    ["general", "election-vote-logs", electionId] as const,
  electionVoteLogs: (
    electionId: number,
    pageNumber: number,
    pageSize: number,
  ) =>
    [
      "general",
      "election-vote-logs",
      electionId,
      { pageNumber, pageSize },
    ] as const,

  // Poll vote logs: invalidation target (all pages) & query cache key
  pollVoteLogsByPoll: (pollId: number) =>
    ["general", "poll-vote-logs", pollId] as const,
  pollVoteLogs: (pollId: number, pageNumber: number, pageSize: number) =>
    ["general", "poll-vote-logs", pollId, { pageNumber, pageSize }] as const,

  // Results
  pollResults: (pollId: number) =>
    ["general", "polls", "results", pollId] as const,
  candidateResults: (
    electionId: number,
    pageNumber: number,
    pageSize: number,
  ) =>
    [
      "general",
      "elections",
      "candidate-results",
      electionId,
      { pageNumber, pageSize },
    ] as const,
};

// --- Active Items ---

export const useActiveElection = () => {
  console.log("[useGeneral] Fetching active election");
  const {
    data: activeElection,
    isLoading: isFetchingActiveElection,
    isError: isActiveElectionError,
    error: activeElectionError,
  } = useQuery<ElectionResponseDTO, AppError>({
    queryKey: generalKeys.activeElection(),
    queryFn: getActiveElection,
    staleTime: 1000 * 60,
    retry: false,
  });

  return {
    activeElection,
    isFetchingActiveElection,
    isActiveElectionError,
    activeElectionError,
  };
};

export const useActivePoll = () => {
  console.log("[useGeneral] Fetching active poll");
  const {
    data: activePoll,
    isLoading: isFetchingActivePoll,
    isError: isActivePollError,
    error: activePollError,
  } = useQuery<PollResponseDTO, AppError>({
    queryKey: generalKeys.activePoll(),
    queryFn: getActivePoll,
    staleTime: 1000 * 60,
    retry: false,
  });

  return {
    activePoll,
    isFetchingActivePoll,
    isActivePollError,
    activePollError,
  };
};

// --- Paged Lists ---

export const usePagedElections = (page = 1, pageSize = 10) => {
  console.log("[useGeneral] Fetching paged elections", { page, pageSize });
  const {
    data: elections,
    isLoading: isFetchingElections,
    isError: isElectionsError,
    error: electionsError,
  } = useQuery<PagedResult<ElectionResponseDTO>, AppError>({
    queryKey: generalKeys.electionsList(page, pageSize),
    queryFn: () => getPagedElections(page, pageSize),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 30,
  });

  return {
    elections,
    isFetchingElections,
    isElectionsError,
    electionsError,
  };
};

export const usePagedPolls = (page = 1, pageSize = 10) => {
  console.log("[useGeneral] Fetching paged polls", { page, pageSize });
  const {
    data: polls,
    isLoading: isFetchingPolls,
    isError: isPollsError,
    error: pollsError,
  } = useQuery<PagedResult<PollResponseDTO>, AppError>({
    queryKey: generalKeys.pollsList(page, pageSize),
    queryFn: () => getPagedPolls(page, pageSize),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 30,
  });

  return {
    polls,
    isFetchingPolls,
    isPollsError,
    pollsError,
  };
};

export const useCandidateProfile = (
  electionId: number,
  candidateId: number,
) => {
  console.log(
    `[useGeneral] Fetching candidate profile (election: ${electionId}, candidate: ${candidateId})`,
  );
  const {
    data: profile,
    isLoading: isFetchingProfile,
    isError: isProfileError,
    error: profileError,
  } = useQuery<CandidateProfileResponseDTO, AppError>({
    queryKey: generalKeys.candidateProfile(electionId, candidateId),
    queryFn: () => getCandidateProfile(electionId, candidateId),
    enabled: electionId > 0 && candidateId > 0,
    staleTime: 1000 * 60,
  });

  return {
    profile,
    isFetchingProfile,
    isProfileError,
    profileError,
  };
};

export const usePagedNominatedCandidates = (
  electionId: number,
  pageNumber = 1,
  pageSize = 10,
) => {
  console.log(
    `[useGeneral] Fetching nominated candidates for election ${electionId}`,
  );
  const {
    data: candidates,
    isLoading: isFetchingCandidates,
    isError: isCandidatesError,
    error: candidatesError,
  } = useQuery<PagedResult<CandidateProfileResponseDTO>, AppError>({
    queryKey: generalKeys.nominatedCandidates(electionId, pageNumber, pageSize),
    queryFn: () =>
      getPagedNominatedCandidates(electionId, pageNumber, pageSize),
    enabled: electionId > 0,
    placeholderData: keepPreviousData,
    staleTime: 1000 * 30,
  });

  return {
    candidates,
    isFetchingCandidates,
    isCandidatesError,
    candidatesError,
  };
};

export const usePagedElectionVoteLogs = (
  electionId: number,
  pageNumber = 1,
  pageSize = 10,
) => {
  console.log(`[useGeneral] Fetching vote logs for election ${electionId}`);
  const {
    data: voteLogs,
    isLoading: isFetchingVoteLogs,
    isError: isVoteLogsError,
    error: voteLogsError,
  } = useQuery<PagedResult<ElectionVoteLogResponseDTO>, AppError>({
    queryKey: generalKeys.electionVoteLogs(electionId, pageNumber, pageSize),
    queryFn: () => getPagedElectionVoteLogs(electionId, pageNumber, pageSize),
    enabled: electionId > 0,
    placeholderData: keepPreviousData,
    staleTime: 1000 * 30,
  });

  return {
    voteLogs,
    isFetchingVoteLogs,
    isVoteLogsError,
    voteLogsError,
  };
};

export const usePagedPollVoteLogs = (
  pollId: number,
  pageNumber = 1,
  pageSize = 10,
) => {
  console.log(`[useGeneral] Fetching vote logs for poll ${pollId}`);
  const {
    data: voteLogs,
    isLoading: isFetchingVoteLogs,
    isError: isVoteLogsError,
    error: voteLogsError,
  } = useQuery<PagedResult<PollVoteLogResponseDTO>, AppError>({
    queryKey: generalKeys.pollVoteLogs(pollId, pageNumber, pageSize),
    queryFn: () => getPagedPollVoteLogs(pollId, pageNumber, pageSize),
    enabled: pollId > 0,
    placeholderData: keepPreviousData,
    staleTime: 1000 * 30,
  });

  return {
    voteLogs,
    isFetchingVoteLogs,
    isVoteLogsError,
    voteLogsError,
  };
};

export const usePollResults = (pollId: number) => {
  console.log(`[useGeneral] Fetching results for poll ${pollId}`);
  const {
    data: pollResults,
    isLoading: isFetchingPollResults,
    isError: isPollResultsError,
    error: pollResultsError,
  } = useQuery<PollResponseDTO, AppError>({
    queryKey: generalKeys.pollResults(pollId),
    queryFn: () => getPollResults(pollId),
    enabled: pollId > 0,
    staleTime: 1000 * 30,
  });

  return {
    pollResults,
    isFetchingPollResults,
    isPollResultsError,
    pollResultsError,
  };
};

export const usePagedCandidateResults = (
  electionId: number,
  pageNumber = 1,
  pageSize = 10,
) => {
  console.log(
    `[useGeneral] Fetching candidate results for election ${electionId}`,
  );
  const {
    data: candidateResults,
    isLoading: isFetchingCandidateResults,
    isError: isCandidateResultsError,
    error: candidateResultsError,
  } = useQuery<PagedResult<CandidateProfileResponseDTO>, AppError>({
    queryKey: generalKeys.candidateResults(electionId, pageNumber, pageSize),
    queryFn: () =>
      getPagedCandidateResultsForElection(electionId, pageNumber, pageSize),
    enabled: electionId > 0,
    placeholderData: keepPreviousData,
    staleTime: 1000 * 30,
  });

  return {
    candidateResults,
    isFetchingCandidateResults,
    isCandidateResultsError,
    candidateResultsError,
  };
};
