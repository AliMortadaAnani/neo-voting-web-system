import { api } from "../api/api";
import type {
  CandidateProfileCreateRequestDTO,
  CandidateProfileResponseDTO,
} from "../types/candidate.types";

export const createCandidateProfile = async (
  electionId: number,
  dto: CandidateProfileCreateRequestDTO,
): Promise<CandidateProfileResponseDTO> => {
  console.log(`[Candidate] Creating profile for election ${electionId}:`, dto);
  const res = await api.post<CandidateProfileResponseDTO>(
    `/Candidate/elections/${electionId}/profiles`,
    dto,
  );
  console.log("[Candidate] Profile created, response:", res.data);
  return res.data;
};
