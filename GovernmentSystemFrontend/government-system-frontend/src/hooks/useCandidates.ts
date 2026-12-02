import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import toast from "react-hot-toast";
import type { AppError } from "../api/api";
import type {
  CandidateResponseDTO,
  PagedResult,
  CandidateRequestDTO,
} from "../types/candidate.types";
import {
  getCandidatesPaged,
  getCandidateDetails,
  addCandidate,
  regenerateNominationToken,
  deleteCandidate,
} from "../services/candidate.services";

export const candidateKeys = {
  all: ["candidates"] as const,
  lists: () => [...candidateKeys.all, "list"] as const,
  list: (page: number, pageSize: number) =>
    [...candidateKeys.lists(), { page, pageSize }] as const,
  details: () => [...candidateKeys.all, "detail"] as const,
  detail: (nationalId: string) =>
    [...candidateKeys.details(), nationalId] as const,
};

export const useCandidates = (page = 1, pageSize = 10) => {
  const {
    data: candidates,
    isLoading: isFetchingCandidates,
    isError: isFetchCandidatesError,
    error: fetchCandidatesError,
    refetch: refetchCandidates,
  } = useQuery<PagedResult<CandidateResponseDTO>, AppError>({
    queryKey: candidateKeys.list(page, pageSize),
    queryFn: () => getCandidatesPaged(page, pageSize),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 30,
  });

  return {
    candidates,
    isFetchingCandidates,
    isFetchCandidatesError,
    fetchCandidatesError,
    refetchCandidates,
  };
};

export const useCandidate = (dto: CandidateRequestDTO | null) => {
  const {
    data: candidate,
    isLoading: isFetchingCandidate,
    isError: isFetchCandidateError,
    error: fetchCandidateError,
    refetch: refetchCandidate,
  } = useQuery<CandidateResponseDTO, AppError>({
    queryKey: candidateKeys.detail(dto?.nationalId ?? ""),
    queryFn: () => getCandidateDetails(dto!),
    enabled: Boolean(dto?.nationalId && dto.nationalId.trim().length > 0),
    staleTime: 1000 * 60,
  });

  return {
    candidate,
    isFetchingCandidate,
    isFetchCandidateError,
    fetchCandidateError,
    refetchCandidate,
  };
};

export const useCandidateMutations = () => {
  const queryClient = useQueryClient();

  const invalidateLists = () =>
    queryClient.invalidateQueries({ queryKey: candidateKeys.lists() });

  const addMutation = useMutation<
    CandidateResponseDTO,
    AppError,
    CandidateRequestDTO
  >({
    mutationFn: addCandidate,
    onSuccess: () => {
      invalidateLists();
      toast.success("Citizen nominated as a candidate successfully");
    },
    onError: (error: AppError) => {
      toast.error(error.message || "Failed to nominate candidate");
    },
  });

  const tokenMutation = useMutation<
    CandidateResponseDTO,
    AppError,
    CandidateRequestDTO
  >({
    mutationFn: regenerateNominationToken,
    onSuccess: (data, variables) => {
      invalidateLists();
      queryClient.setQueryData(
        candidateKeys.detail(variables.nationalId),
        data,
      );
      toast.success("New nomination token generated successfully");
    },
    onError: (error: AppError) => {
      toast.error(error.message || "Failed to generate new nomination token");
    },
  });

  const deleteMutation = useMutation<boolean, AppError, CandidateRequestDTO>({
    mutationFn: deleteCandidate,
    onSuccess: (_, variables) => {
      invalidateLists();
      queryClient.removeQueries({
        queryKey: candidateKeys.detail(variables.nationalId),
      });
      toast.success("Candidate record removed successfully");
    },
    onError: (error: AppError) => {
      toast.error(error.message || "Failed to remove candidate");
    },
  });

  return {
    addCandidate: addMutation.mutate,
    isAddingCandidate: addMutation.isPending,
    isAddCandidateError: addMutation.isError,
    addCandidateError: addMutation.error,
    addCandidateResponse: addMutation.data,
    regenerateNominationToken: tokenMutation.mutate,
    isRegeneratingNominationToken: tokenMutation.isPending,
    isRegenerateNominationTokenError: tokenMutation.isError,
    regenerateNominationTokenError: tokenMutation.error,
    regenerateNominationTokenResponse: tokenMutation.data,
    deleteCandidate: deleteMutation.mutate,
    isDeletingCandidate: deleteMutation.isPending,
    isDeleteCandidateError: deleteMutation.isError,
    deleteCandidateError: deleteMutation.error,
  };
};
