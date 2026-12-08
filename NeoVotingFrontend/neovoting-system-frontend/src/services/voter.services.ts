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
  const res = await api.post<ElectionVoteLogResponseDTO>(
    `/Voter/elections/${electionId}/vote`,
    dto,
  );
  return res.data;
};

export const castVoteInPoll = async (
  pollId: number,
  dto: VoterCastPollRequestDTO,
): Promise<PollVoteLogResponseDTO> => {
  const res = await api.post<PollVoteLogResponseDTO>(
    `/Voter/polls/${pollId}/vote`,
    dto,
  );
  return res.data;
};

export const checkVoteInElection = async (
  electionId: number,
): Promise<boolean> => {
  const res = await api.post<boolean>(
    `/Voter/elections/${electionId}/check-vote`,
  );
  return res.data;
};

export const checkVoteInPoll = async (pollId: number): Promise<boolean> => {
  const res = await api.post<boolean>(`/Voter/polls/${pollId}/check-vote`);
  return res.data;
};
