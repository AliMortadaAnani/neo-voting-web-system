import { api } from "../api/api";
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

export const getCandidateProfile = async (
  electionId: number,
  candidateId: number,
): Promise<CandidateProfileResponseDTO> => {
  const res = await api.get<CandidateProfileResponseDTO>(
    `/General/elections/${electionId}/profiles/${candidateId}`,
  );
  return res.data;
};

export const getActiveElection = async (): Promise<ElectionResponseDTO> => {
  const res = await api.get<ElectionResponseDTO>("/General/elections/active");
  return res.data;
};

export const getActivePoll = async (): Promise<PollResponseDTO> => {
  const res = await api.get<PollResponseDTO>("/General/polls/active");
  return res.data;
};

export const getPagedElections = async (
  page = 1,
  pageSize = 10,
): Promise<PagedResult<ElectionResponseDTO>> => {
  const res = await api.get<any>("/General/elections/paged", {
    params: { page, pageSize },
  });
  return res.data;
};

export const getPagedPolls = async (
  page = 1,
  pageSize = 10,
): Promise<PagedResult<PollResponseDTO>> => {
  const res = await api.get<any>("/General/polls/paged", {
    params: { page, pageSize },
  });

  return res.data;
};

export const getPagedNominatedCandidates = async (
  electionId: number,
  pageNumber = 1,
  pageSize = 10,
): Promise<PagedResult<CandidateProfileResponseDTO>> => {
  const res = await api.get<any>(
    `/General/elections/${electionId}/candidates/paged`,
    { params: { pageNumber, pageSize } },
  );
  return res.data;
};

export const getPagedElectionVoteLogs = async (
  electionId: number,
  pageNumber = 1,
  pageSize = 10,
): Promise<PagedResult<ElectionVoteLogResponseDTO>> => {
  const res = await api.get<any>(`/General/elections/${electionId}/voteLogs`, {
    params: { pageNumber, pageSize },
  });
  return res.data;
};

export const getPagedPollVoteLogs = async (
  pollId: number,
  pageNumber = 1,
  pageSize = 10,
): Promise<PagedResult<PollVoteLogResponseDTO>> => {
  const res = await api.get<any>(`/General/polls/${pollId}/voteLogs`, {
    params: { pageNumber, pageSize },
  });
  return res.data;
};

export const getPollResults = async (
  pollId: number,
): Promise<PollResponseDTO> => {
  const res = await api.get<PollResponseDTO>(
    `/General/polls/${pollId}/results`,
  );
  return res.data;
};

export const getPagedCandidateResultsForElection = async (
  electionId: number,
  pageNumber = 1,
  pageSize = 10,
): Promise<PagedResult<CandidateProfileResponseDTO>> => {
  const res = await api.get<any>(
    `/General/elections/${electionId}/candidateResults`,
    { params: { pageNumber, pageSize } },
  );
  return res.data;
};
