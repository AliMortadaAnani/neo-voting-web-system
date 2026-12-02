import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import toast from "react-hot-toast";

import type { AppError } from "../api/api";

import {
  createCitizen,
  deleteCitizen,
  getCitizenDetails,
  getCitizensPaged,
  updateCitizen,
} from "../services/citizen.services";
import type {
  CitizenCreateRequestDTO,
  CitizenFetchRequestDTO,
  CitizenResponseDTO,
  CitizenUpdateRequestDTO,
  PagedResult,
} from "../types/citizen.types";

import { candidateKeys } from "./useCandidates";
import { voterKeys } from "./useVoters";

export const citizenKeys = {
  all: ["citizens"] as const,
  lists: () => [...citizenKeys.all, "list"] as const,
  list: (page: number, pageSize: number) =>
    [...citizenKeys.lists(), { page, pageSize }] as const,
  details: () => [...citizenKeys.all, "detail"] as const,
  detail: (nationalId: string) =>
    [...citizenKeys.details(), nationalId] as const,
};

export const useCitizens = (page = 1, pageSize = 10) => {
  const {
    data: citizens,
    isLoading: isFetchingCitizens,
    isError: isFetchCitizensError,
    error: fetchCitizensError,
    refetch: refetchCitizens,
  } = useQuery<PagedResult<CitizenResponseDTO>, AppError>({
    queryKey: citizenKeys.list(page, pageSize),
    queryFn: () => getCitizensPaged(page, pageSize),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 30,
  });

  return {
    citizens,
    isFetchingCitizens,
    isFetchCitizensError,
    fetchCitizensError,
    refetchCitizens,
  };
};

export const useCitizen = (dto: CitizenFetchRequestDTO | null) => {
  const {
    data: citizen,
    isLoading: isFetchingCitizen,
    isError: isFetchCitizenError,
    error: fetchCitizenError,
    refetch: refetchCitizen,
  } = useQuery<CitizenResponseDTO, AppError>({
    queryKey: citizenKeys.detail(dto?.nationalId ?? ""),
    queryFn: () => getCitizenDetails(dto!),
    enabled: Boolean(dto?.nationalId && dto.nationalId.trim().length > 0),
    staleTime: 1000 * 60,
  });

  return {
    citizen,
    isFetchingCitizen,
    isFetchCitizenError,
    fetchCitizenError,
    refetchCitizen,
  };
};

export const useCitizenMutations = () => {
  const queryClient = useQueryClient();

  const invalidateLists = () =>
    queryClient.invalidateQueries({ queryKey: citizenKeys.lists() });

  const invalidateVoters = () =>
    queryClient.invalidateQueries({ queryKey: voterKeys.all });

  const invalidateCandidates = () =>
    queryClient.invalidateQueries({ queryKey: candidateKeys.all });

  const createMutation = useMutation<
    CitizenResponseDTO,
    AppError,
    CitizenCreateRequestDTO
  >({
    mutationFn: createCitizen,
      onSuccess: () => {
      invalidateLists();
      toast.success("Citizen created successfully");
    },
    onError: (error: AppError) => {
      toast.error(error.message || "Failed to create citizen");
    },
  });

  const updateMutation = useMutation<
    CitizenResponseDTO,
    AppError,
    CitizenUpdateRequestDTO
  >({
    mutationFn: updateCitizen,
    onSuccess: (data, variables) => {
      queryClient.setQueryData(citizenKeys.detail(variables.nationalId), data);
      invalidateLists();
      invalidateVoters();
      invalidateCandidates();
      toast.success("Citizen updated successfully");
    },
    onError: (error: AppError) => {
      toast.error(error.message || "Failed to update citizen");
    },
  });

  const deleteMutation = useMutation<boolean, AppError, CitizenFetchRequestDTO>(
    {
      mutationFn: deleteCitizen,
      onSuccess: (_, variables) => {
        invalidateLists();
        queryClient.removeQueries({
          queryKey: citizenKeys.detail(variables.nationalId),
        });
        invalidateVoters();
        invalidateCandidates();

        toast.success("Citizen deleted successfully");
      },
      onError: (error: AppError) => {
        toast.error(error.message || "Failed to delete citizen");
      },
    },
  );

  return {
    createCitizen: createMutation.mutate,
    isCreatingCitizen: createMutation.isPending,
    isCreateCitizenError: createMutation.isError,
    createCitizenError: createMutation.error,
    createCitizenResponse: createMutation.data,
    updateCitizen: updateMutation.mutate,
    isUpdatingCitizen: updateMutation.isPending,
    isUpdateCitizenError: updateMutation.isError,
    updateCitizenError: updateMutation.error,
    updateCitizenResponse: updateMutation.data,
    deleteCitizen: deleteMutation.mutate,
    isDeletingCitizen: deleteMutation.isPending,
    isDeleteCitizenError: deleteMutation.isError,
    deleteCitizenError: deleteMutation.error,
  };
};
