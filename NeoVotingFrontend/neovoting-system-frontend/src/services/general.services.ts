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
  console.log(
    `[General] Loading candidate profile (election: ${electionId}, candidate: ${candidateId})`,
  );
  const res = await api.get<CandidateProfileResponseDTO>(
    `/General/elections/${electionId}/profiles/${candidateId}`,
  );
  console.log("[General] Candidate profile loaded, response:", res.data);
  return res.data;
};

export const getActiveElection = async (): Promise<ElectionResponseDTO> => {
  console.log("[General] Loading active election");
  const res = await api.get<ElectionResponseDTO>("/General/elections/active");
  console.log("[General] Active election loaded, response:", res.data);
  return res.data;
};

export const getActivePoll = async (): Promise<PollResponseDTO> => {
  console.log("[General] Loading active poll");
  const res = await api.get<PollResponseDTO>("/General/polls/active");
  console.log("[General] Active poll loaded, response:", res.data);
  return res.data;
};

export const getPagedElections = async (
  page = 1,
  pageSize = 10,
): Promise<PagedResult<ElectionResponseDTO>> => {
  console.log("[General] Loading paged elections", { page, pageSize });
  const res = await api.get<any>("/General/elections/paged", {
    params: { page, pageSize },
  });
  const data: PagedResult<ElectionResponseDTO> = res.data?.value ?? res.data;
  console.log("[General] Paged elections loaded, response:", data);
  return data;
};

export const getPagedPolls = async (
  page = 1,
  pageSize = 10,
): Promise<PagedResult<PollResponseDTO>> => {
  console.log("[General] Loading paged polls", { page, pageSize });
  const res = await api.get<any>("/General/polls/paged", {
    params: { page, pageSize },
  });
  const data: PagedResult<PollResponseDTO> = res.data?.value ?? res.data;
  console.log("[General] Paged polls loaded, response:", data);
  return data;
};

export const getPagedNominatedCandidates = async (
  electionId: number,
  pageNumber = 1,
  pageSize = 10,
): Promise<PagedResult<CandidateProfileResponseDTO>> => {
  console.log(`[General] Loading candidates for election ${electionId}`, {
    pageNumber,
    pageSize,
  });
  const res = await api.get<any>(
    `/General/elections/${electionId}/candidates/paged`,
    { params: { pageNumber, pageSize } },
  );
  const data: PagedResult<CandidateProfileResponseDTO> =
    res.data?.value ?? res.data;
  console.log("[General] Nominated candidates loaded, response:", data);
  return data;
};

export const getPagedElectionVoteLogs = async (
  electionId: number,
  pageNumber = 1,
  pageSize = 10,
): Promise<PagedResult<ElectionVoteLogResponseDTO>> => {
  console.log(`[General] Loading vote logs for election ${electionId}`, {
    pageNumber,
    pageSize,
  });
  const res = await api.get<any>(`/General/elections/${electionId}/voteLogs`, {
    params: { pageNumber, pageSize },
  });
  const data: PagedResult<ElectionVoteLogResponseDTO> =
    res.data?.value ?? res.data;
  console.log("[General] Election vote logs loaded, response:", data);
  return data;
};

export const getPagedPollVoteLogs = async (
  pollId: number,
  pageNumber = 1,
  pageSize = 10,
): Promise<PagedResult<PollVoteLogResponseDTO>> => {
  console.log(`[General] Loading vote logs for poll ${pollId}`, {
    pageNumber,
    pageSize,
  });
  const res = await api.get<any>(`/General/polls/${pollId}/voteLogs`, {
    params: { pageNumber, pageSize },
  });
  const data: PagedResult<PollVoteLogResponseDTO> = res.data?.value ?? res.data;
  console.log("[General] Poll vote logs loaded, response:", data);
  return data;
};

export const getPollResults = async (
  pollId: number,
): Promise<PollResponseDTO> => {
  console.log(`[General] Loading results for poll ${pollId}`);
  const res = await api.get<PollResponseDTO>(
    `/General/polls/${pollId}/results`,
  );
  console.log("[General] Poll results loaded, response:", res.data);
  return res.data;
};

export const getPagedCandidateResultsForElection = async (
  electionId: number,
  pageNumber = 1,
  pageSize = 10,
): Promise<PagedResult<CandidateProfileResponseDTO>> => {
  console.log(
    `[General] Loading candidate results for election ${electionId}`,
    { pageNumber, pageSize },
  );
  const res = await api.get<any>(
    `/General/elections/${electionId}/candidateResults`,
    { params: { pageNumber, pageSize } },
  );
  const data: PagedResult<CandidateProfileResponseDTO> =
    res.data?.value ?? res.data;
  console.log("[General] Candidate results loaded, response:", data);
  return data;
};
