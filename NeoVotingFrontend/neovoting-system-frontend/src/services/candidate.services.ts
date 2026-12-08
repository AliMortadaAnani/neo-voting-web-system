import { api } from "../api/api";
import type {
  CandidateProfileCreateRequestDTO,
  CandidateProfileResponseDTO,
} from "../types/candidate.types";

export const createCandidateProfile = async (
  electionId: number,
  dto: CandidateProfileCreateRequestDTO,
): Promise<CandidateProfileResponseDTO> => {
  const res = await api.post<CandidateProfileResponseDTO>(
    `/Candidate/elections/${electionId}/profiles`,
    dto,
  );
  return res.data;
};
