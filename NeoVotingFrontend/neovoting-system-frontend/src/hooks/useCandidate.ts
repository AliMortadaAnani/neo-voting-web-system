import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import type { AppError } from "../api/api";
import type {
  CandidateProfileCreateRequestDTO,
  CandidateProfileResponseDTO,
} from "../types/candidate.types";
import { createCandidateProfile } from "../services/candidate.services";
import { generalKeys } from "./useGeneral";

// --- Query Key Factory ---
export const candidateKeys = {
  all: ["candidate"] as const,
};

export const useCandidateMutations = () => {
  const queryClient = useQueryClient();

  const createProfileMutation = useMutation<
    CandidateProfileResponseDTO,
    AppError,
    { electionId: number; dto: CandidateProfileCreateRequestDTO }
  >({
    mutationFn: ({ electionId, dto }) =>
      createCandidateProfile(electionId, dto),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({
        queryKey: generalKeys.nominatedCandidates(variables.electionId, 1, 10),
      });
      queryClient.invalidateQueries({
        queryKey: generalKeys.candidateProfile(
          variables.electionId,
          data.candidateAccountId,
        ),
      });
      toast.success("Nomination profile submitted successfully!");
      console.log("[useCandidate] Profile created successfully:", data);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create candidate profile");
      console.error(
        "[useCandidate] Failed to create candidate profile:",
        error,
      );
    },
  });

  return {
    createProfile: createProfileMutation.mutate,
    isCreatingProfile: createProfileMutation.isPending,
    createProfileError: createProfileMutation.error,
    createProfileResponse: createProfileMutation.data,
  };
};
