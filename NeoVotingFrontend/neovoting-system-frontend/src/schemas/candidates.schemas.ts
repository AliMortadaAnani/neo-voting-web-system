import { z } from "zod";

export const candidateProfileCreateSchema = z.object({
  nominationReasons: z
    .string()
    .trim()
    .min(3, "Nomination reasons must be at least 3 characters")
    .max(4000, "Nomination reasons must be at most 4000 characters"),
});
