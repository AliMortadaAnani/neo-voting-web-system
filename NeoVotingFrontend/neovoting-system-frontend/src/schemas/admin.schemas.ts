import { z } from "zod";

export const createElectionSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, "Name must be at least 3 characters")
      .max(100, "Name must be at most 100 characters"),
    nominationStartDate: z.string().min(1, "Nomination start date is required"),
    nominationEndDate: z.string().min(1, "Nomination end date is required"),
    votingStartDate: z.string().min(1, "Voting start date is required"),
    votingEndDate: z.string().min(1, "Voting end date is required"),
  })
  .refine(
    (data) =>
      new Date(data.nominationStartDate) < new Date(data.nominationEndDate),
    {
      message: "Nomination end date must be after nomination start date",
      path: ["nominationEndDate"],
    },
  )
  .refine(
    (data) =>
      new Date(data.nominationEndDate) <= new Date(data.votingStartDate),
    {
      message:
        "Voting start date must be after or equal to nomination end date",
      path: ["votingStartDate"],
    },
  )
  .refine(
    (data) => new Date(data.votingStartDate) < new Date(data.votingEndDate),
    {
      message: "Voting end date must be after voting start date",
      path: ["votingEndDate"],
    },
  );

export const createPollSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, "Name must be at least 3 characters")
      .max(100, "Name must be at most 100 characters"),
    question: z
      .string()
      .trim()
      .min(3, "Question must be at least 3 characters")
      .max(4000, "Question must be at most 4000 characters"),
    startDate: z.string().min(1, "Start date is required"),
    endDate: z.string().min(1, "End date is required"),
    answers: z
      .array(
        z
          .string()
          .trim()
          .min(1, "Answer cannot be empty")
          .max(4000, "Answer must be at most 4000 characters"),
      )
      .min(2, "A poll must have at least 2 answers"),
  })
  .refine((data) => new Date(data.startDate) < new Date(data.endDate), {
    message: "End date must be after start date",
    path: ["endDate"],
  });
