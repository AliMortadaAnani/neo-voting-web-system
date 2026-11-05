import { api } from "../api/api";
import type {
  AuthResponseDTO,
  LoginRequestDTO,
  RegisterVoterOrCandidateRequestDTO,
  RegisterVoterOrCandidateResponseDTO,
} from "../types/auth.types";

export const login = async (dto: LoginRequestDTO): Promise<AuthResponseDTO> => {
  console.log("[Auth] Login started:", { userName: dto.userName });
  const res = await api.post<AuthResponseDTO>("/Auth/cookies/login", dto);
  console.log("[Auth] Login completed, response:", res.data);
  return res.data;
};

export const logout = async (): Promise<boolean> => {
  console.log("[Auth] Logout started");
  const res = await api.post<boolean>("/Auth/cookies/logout");
  console.log("[Auth] Logout completed, response:", res.data);
  return res.data;
};

export const refreshToken = async (dto?: {
  refreshToken?: string;
  accessToken?: string;
}): Promise<AuthResponseDTO> => {
  console.log("[Auth] Refresh token requested");
  const res = await api.post<AuthResponseDTO>(
    "/Auth/cookies/refresh-token",
    dto ?? {},
  );
  console.log("[Auth] Refresh token completed, response:", res.data);
  return res.data;
};

export const registerVoter = async (
  dto: RegisterVoterOrCandidateRequestDTO,
): Promise<RegisterVoterOrCandidateResponseDTO> => {
  console.log("[Auth] Registering voter:", { userName: dto.userName });
  const res = await api.post<RegisterVoterOrCandidateResponseDTO>(
    "/Auth/register-voter",
    dto,
  );
  console.log("[Auth] Voter registered, response:", res.data);
  return res.data;
};

export const registerCandidate = async (
  dto: RegisterVoterOrCandidateRequestDTO,
): Promise<RegisterVoterOrCandidateResponseDTO> => {
  console.log("[Auth] Registering candidate:", { userName: dto.userName });
  const res = await api.post<RegisterVoterOrCandidateResponseDTO>(
    "/Auth/register-candidate",
    dto,
  );
  console.log("[Auth] Candidate registered, response:", res.data);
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
