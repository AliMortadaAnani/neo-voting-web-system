import { api } from "../api/api";
import type {
  ElectionVoteLogResponseDTO,
  PollVoteLogResponseDTO,
  VoterCastElectionRequestDTO,
  VoterCastPollRequestDTO,
} from "../types/voter.types";

export const castVoteInElection = async (
  electionId: number,
  dto: VoterCastElectionRequestDTO,
): Promise<ElectionVoteLogResponseDTO> => {
  console.log(`[Voter] Casting vote in election ${electionId}:`, dto);
  const res = await api.post<ElectionVoteLogResponseDTO>(
    `/Voter/elections/${electionId}/vote`,
    dto,
  );
  console.log("[Voter] Election vote cast, response:", res.data);
  return res.data;
};

export const castVoteInPoll = async (
  pollId: number,
  dto: VoterCastPollRequestDTO,
): Promise<PollVoteLogResponseDTO> => {
  console.log(`[Voter] Casting vote in poll ${pollId}:`, dto);
  const res = await api.post<PollVoteLogResponseDTO>(
    `/Voter/polls/${pollId}/vote`,
    dto,
  );
  console.log("[Voter] Poll vote cast, response:", res.data);
  return res.data;
};

export const checkVoteInElection = async (
  electionId: number,
): Promise<boolean> => {
  console.log(`[Voter] Checking vote status in election ${electionId}`);
  const res = await api.post<boolean>(
    `/Voter/elections/${electionId}/check-vote`,
  );
  console.log("[Voter] Election vote check result:", res.data);
  return res.data;
};

export const checkVoteInPoll = async (pollId: number): Promise<boolean> => {
  console.log(`[Voter] Checking vote status in poll ${pollId}`);
  const res = await api.post<boolean>(`/Voter/polls/${pollId}/check-vote`);
  console.log("[Voter] Poll vote check result:", res.data);
  return res.data;
};
