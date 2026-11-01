import { z } from "zod";

export const voterCastElectionSchema = z.object({
  selectedCandidateProfileId: z
    .number({
      message: "SelectedCandidateProfileId is required.",
    })
    .int()
    .positive("Please select a valid candidate"),
});

export const voterCastPollSchema = z.object({
  selectedPollAnswerId: z
    .number({
      message: "SelectedPollAnswerId is required.",
    })
    .int()
    .positive("Please select a valid answer"),
});
