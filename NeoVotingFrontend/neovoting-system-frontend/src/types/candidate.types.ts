import { z } from "zod";
import { candidateProfileCreateSchema } from "../schemas/candidates.schemas";
import type { PagedResult } from "./common.types";

// --- Request DTO inferred from Schema ---
export type CandidateProfileCreateRequestDTO = z.infer<
  typeof candidateProfileCreateSchema
>;

// --- Response DTO ---
export type CandidateProfileResponseDTO = {
  candidateProfileId: number;
  candidateAccountId: number;
  firstName: string;
  lastName: string;
  gender: string;
  dateOfBirth: string;
  nominationReasons: string;
  votesCount?: number;
};

export type { PagedResult };
