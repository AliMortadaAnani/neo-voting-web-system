import { z } from "zod";
import {
  voterCastElectionSchema,
  voterCastPollSchema,
} from "../schemas/voter.schemas";
import type { PagedResult } from "./common.types";

// --- Request DTOs inferred from Schemas ---
export type VoterCastElectionRequestDTO = z.infer<
  typeof voterCastElectionSchema
>;
export type VoterCastPollRequestDTO = z.infer<typeof voterCastPollSchema>;

// --- Response DTOs ---
export type ElectionVoteLogResponseDTO = {
  voteId: string;
  timestampUTC: string;
};

export type PollVoteLogResponseDTO = {
  voteId: string;
  timestampUTC: string;
};

export type { PagedResult };
