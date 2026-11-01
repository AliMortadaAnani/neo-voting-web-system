import { z } from "zod";
import {
  createElectionSchema,
  createPollSchema,
} from "../schemas/admin.schemas";
import type { PagedResult, Status, SystemActionType } from "./common.types";

// --- Request DTOs inferred from Schemas ---
export type ElectionCreateRequestDTO = z.infer<typeof createElectionSchema>;
export type PollCreateRequestDTO = z.infer<typeof createPollSchema>;

// --- Response DTOs ---
export type ElectionResponseDTO = {
  id: number;
  name: string;
  nominationStartDate: string;
  nominationEndDate: string;
  votingStartDate: string;
  votingEndDate: string;
  status: Status;
};

export type PollAnswerDTO = {
  id: number;
  answer: string;
  votesCount?: number;
};

export type PollResponseDTO = {
  id: number;
  name: string;
  question: string;
  startDate: string;
  endDate: string;
  status: Status;
  answers: PollAnswerDTO[];
};

export type SystemAuditLogResponseDTO = {
  id: number;
  timestampUTC: string;
  actionType: SystemActionType;
  details?: string;
  adminId: number;
  username: string;
};

export type { PagedResult };
