import { z } from "zod";

export const loginSchema = z.object({
  userName: z
    .string()
    .trim()
    .min(1, "Username is required")
    .min(3, "Username must be at least 3 characters")
    .max(100, "Username cannot exceed 100 characters"),
  password: z
    .string()
    .trim()
    .min(1, "Password is required")
    .min(3, "Password must be at least 3 characters")
    .max(100, "Password cannot exceed 100 characters"),
});

// --- Unified Registration Schema (Voter & Candidate) ---
export const registerVoterOrCandidateSchema = z
  .object({
    userName: z
      .string()
      .trim()
      .min(1, "Username is required")
      .min(3, "Username must be at least 3 characters")
      .max(100, "Username cannot exceed 100 characters"),
    newPassword: z
      .string()
      .trim()
      .min(1, "Password is required")
      .min(3, "Password must be at least 3 characters")
      .max(100, "Password cannot exceed 100 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    nationalId: z
      .string()
      .trim()
      .min(1, "National ID is required")
      .max(100, "National ID cannot exceed 100 characters"),
    votingOrNominationToken: z
      .string()
      .trim()
      .min(1, "Verification Token is required")
      .max(100, "Token cannot exceed 100 characters"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "NewPassword and ConfirmPassword must match",
    path: ["confirmPassword"], // Attaches error directly to the confirmPassword field
  });
