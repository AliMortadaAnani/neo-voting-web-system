import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import toast from "react-hot-toast";
import type { AppError } from "../api/api";
import {
  addVoter,
  deleteVoter,
  getVoterDetails,
  getVotersPaged,
  regenerateVotingToken,
} from "../services/voter.services";
import type {
  PagedResult,
  VoterRequestDTO,
  VoterResponseDTO,
} from "../types/voter.types";

export const voterKeys = {
  all: ["voters"] as const,
  lists: () => [...voterKeys.all, "list"] as const,
  list: (page: number, pageSize: number) =>
    [...voterKeys.lists(), { page, pageSize }] as const,
  details: () => [...voterKeys.all, "detail"] as const,
  detail: (nationalId: string) => [...voterKeys.details(), nationalId] as const,
};

export const useVoters = (page = 1, pageSize = 10) => {
  const {
    data: voters,
    isLoading: isFetchingVoters,
    isError: isFetchVotersError,
    error: fetchVotersError,
    refetch: refetchVoters,
  } = useQuery<PagedResult<VoterResponseDTO>, AppError>({
    queryKey: voterKeys.list(page, pageSize),
    queryFn: () => getVotersPaged(page, pageSize),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 30,
  });

  return {
    voters,
    isFetchingVoters,
    isFetchVotersError,
    fetchVotersError,
    refetchVoters,
  };
};

export const useVoter = (dto: VoterRequestDTO | null) => {
  const {
    data: voter,
    isLoading: isFetchingVoter,
    isError: isFetchVoterError,
    error: fetchVoterError,
    refetch: refetchVoter,
  } = useQuery<VoterResponseDTO, AppError>({
    queryKey: voterKeys.detail(dto?.nationalId ?? ""),
    queryFn: () => getVoterDetails(dto!),
    enabled: Boolean(dto?.nationalId && dto.nationalId.trim().length > 0),
    staleTime: 1000 * 60,
  });

  return {
    voter,
    isFetchingVoter,
    isFetchVoterError,
    fetchVoterError,
    refetchVoter,
  };
};

export const useVoterMutations = () => {
  const queryClient = useQueryClient();

  const invalidateLists = () =>
    queryClient.invalidateQueries({ queryKey: voterKeys.lists() });

  const addMutation = useMutation<VoterResponseDTO, AppError, VoterRequestDTO>({
    mutationFn: addVoter,
    onSuccess: () => {
      invalidateLists();
      toast.success("Citizen enrolled as a voter successfully");
    },
    onError: (error: AppError) => {
      toast.error(error.message || "Failed to enroll voter");
    },
  });

  const tokenMutation = useMutation<
    VoterResponseDTO,
    AppError,
    VoterRequestDTO
  >({
    mutationFn: regenerateVotingToken,
    onSuccess: (data, variables) => {
      invalidateLists();
      queryClient.setQueryData(voterKeys.detail(variables.nationalId), data);
      toast.success("New voting token generated successfully");
    },
    onError: (error: AppError) => {
      toast.error(error.message || "Failed to generate new voting token");
    },
  });

  const deleteMutation = useMutation<boolean, AppError, VoterRequestDTO>({
    mutationFn: deleteVoter,
    onSuccess: (_, variables) => {
      invalidateLists();
      queryClient.removeQueries({
        queryKey: voterKeys.detail(variables.nationalId),
      });
      toast.success("Voter record removed successfully");
    },
    onError: (error: AppError) => {
      toast.error(error.message || "Failed to remove voter");
    },
  });

  return {
    addVoter: addMutation.mutate,
    isAddingVoter: addMutation.isPending,
    isAddVoterError: addMutation.isError,
    addVoterError: addMutation.error,
    addVoterResponse: addMutation.data,
    regenerateVotingToken: tokenMutation.mutate,
    isRegeneratingVotingToken: tokenMutation.isPending,
    isRegenerateVotingTokenError: tokenMutation.isError,
    regenerateVotingTokenError: tokenMutation.error,
    regenerateVotingTokenResponse: tokenMutation.data,
    deleteVoter: deleteMutation.mutate,
    isDeletingVoter: deleteMutation.isPending,
    isDeleteVoterError: deleteMutation.isError,
    deleteVoterError: deleteMutation.error,
  };
};
