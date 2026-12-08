import { api } from "../api/api";
import type {
  AuthResponseDTO,
  LoginRequestDTO,
  RegisterVoterOrCandidateRequestDTO,
  RegisterVoterOrCandidateResponseDTO,
} from "../types/auth.types";

export const login = async (dto: LoginRequestDTO): Promise<AuthResponseDTO> => {
  const res = await api.post<AuthResponseDTO>("/Auth/cookies/login", dto);
  return res.data;
};

export const logout = async (): Promise<boolean> => {
  const res = await api.post<boolean>("/Auth/cookies/logout");
  return res.data;
};

export const refreshToken = async (dto?: {
  refreshToken?: string;
  accessToken?: string;
}): Promise<AuthResponseDTO> => {
  const res = await api.post<AuthResponseDTO>(
    "/Auth/cookies/refresh-token",
    dto ?? {},
  );
  return res.data;
};

export const registerVoter = async (
  dto: RegisterVoterOrCandidateRequestDTO,
): Promise<RegisterVoterOrCandidateResponseDTO> => {
  const res = await api.post<RegisterVoterOrCandidateResponseDTO>(
    "/Auth/register-voter",
    dto,
  );
  return res.data;
};

export const registerCandidate = async (
  dto: RegisterVoterOrCandidateRequestDTO,
): Promise<RegisterVoterOrCandidateResponseDTO> => {
  const res = await api.post<RegisterVoterOrCandidateResponseDTO>(
    "/Auth/register-candidate",
    dto,
  );
  return res.data;
};

////
export const testAdminEndpoint = async (): Promise<string> => {
  const res = await api.get<string>("/Auth/test-admin");
  return res.data;
};

export const testVoterEndpoint = async (): Promise<string> => {
  const res = await api.get<string>("/Auth/test-voter");
  return res.data;
};

export const testCandidateEndpoint = async (): Promise<string> => {
  const res = await api.get<string>("/Auth/test-candidate");
  return res.data;
};
