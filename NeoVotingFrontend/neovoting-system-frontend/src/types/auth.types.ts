import { z } from "zod";
import {
  loginSchema,
  registerVoterOrCandidateSchema,
} from "../schemas/auth.schemas";
import type { Governorate, RoleType } from "./common.types";

// --- Request DTOs inferred from Schemas ---
export type LoginRequestDTO = z.infer<typeof loginSchema>;
export type RegisterVoterOrCandidateRequestDTO = z.infer<
  typeof registerVoterOrCandidateSchema
>;

// --- Response DTOs ---
export type AuthResponseDTO = {
  accessToken: string;
  refreshToken?: string; //it is guaranteed to be null from server
  accessTokenExpiration: string;
  refreshTokenExpiration: string;
  applicationUserId: number;
  accountId?: number;
  userName: string;
  firstName?: string;
  lastName?: string;
  governorate?: Governorate;
  dateOfBirth?: string;
  gender?: string;
  role: RoleType;
};

export type RegisterVoterOrCandidateResponseDTO = {
  applicationUserId: number;
  accountId: number;
  userName: string;
  firstName: string;
  lastName: string;
  governorate: Governorate;
  dateOfBirth: string;
  gender: string;
  role: RoleType;
  message: string;
};
