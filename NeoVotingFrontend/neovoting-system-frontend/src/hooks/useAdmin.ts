import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import toast from "react-hot-toast";
import type { AppError } from "../api/api";
import type {
  ElectionCreateRequestDTO,
  ElectionResponseDTO,
  PagedResult,
  PollCreateRequestDTO,
  PollResponseDTO,
  SystemAuditLogResponseDTO,
} from "../types/admin.types";
import type { SystemActionType } from "../types/common.types";
import {
  createElection,
  createPoll,
  startElection,
  completeElection,
  startPoll,
  completePoll,
  getPagedSystemAuditLogs,
} from "../services/admin.services";
import { generalKeys } from "./useGeneral";

// --- Query Key Factory (Flat & Direct) ---
export const adminKeys = {
  // Invalidation target for all audit logs
  auditLogs: () => ["admin", "audit-logs"] as const,
  // Cache key for the query
  auditLogsList: (params?: {
    actionTypesEnum?: SystemActionType;
    adminId?: number;
    pageNumber?: number;
    pageSize?: number;
  }) => ["admin", "audit-logs", params] as const,
};

// --- Query: System Audit Logs ---

export const useSystemAuditLogs = (params?: {
  actionTypesEnum?: SystemActionType;
  adminId?: number;
  pageNumber?: number;
  pageSize?: number;
}) => {
  console.log("[useAdmin] Fetching system audit logs", params);
  const {
    data: auditLogs,
    isLoading: isFetchingAuditLogs,
    isError: isAuditLogsError,
    error: auditLogsError,
  } = useQuery<PagedResult<SystemAuditLogResponseDTO>, AppError>({
    queryKey: adminKeys.auditLogsList(params),
    queryFn: () => getPagedSystemAuditLogs(params),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 30,
  });

  return {
    auditLogs,
    isFetchingAuditLogs,
    isAuditLogsError,
    auditLogsError,
  };
};

// --- Mutations: Administrative Operations ---

export const useAdminMutations = () => {
  const queryClient = useQueryClient();

  const invalidateElections = () => {
    queryClient.invalidateQueries({ queryKey: generalKeys.electionsLists() });
    queryClient.invalidateQueries({ queryKey: generalKeys.activeElection() });
    // if an election is created, then the active election is guaranteed to change
    queryClient.invalidateQueries({ queryKey: adminKeys.auditLogs() });
  };

  const invalidatePolls = () => {
    queryClient.invalidateQueries({ queryKey: generalKeys.pollsLists() });
    queryClient.invalidateQueries({ queryKey: generalKeys.activePoll() });
    queryClient.invalidateQueries({ queryKey: adminKeys.auditLogs() });
  };

  const createElectionMutation = useMutation<
    ElectionResponseDTO,
    AppError,
    ElectionCreateRequestDTO
  >({
    mutationFn: createElection,
    onSuccess: (data) => {
      invalidateElections();
      toast.success(`Election "${data.name}" created successfully`);
      console.log("[useAdmin] Election created:", data);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create election");
      console.error("[useAdmin] Failed to create election:", error);
    },
  });

  const createPollMutation = useMutation<
    PollResponseDTO,
    AppError,
    PollCreateRequestDTO
  >({
    mutationFn: createPoll,
    onSuccess: (data) => {
      invalidatePolls();
      toast.success(`Poll "${data.name}" created successfully`);
      console.log("[useAdmin] Poll created:", data);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create poll");
      console.error("[useAdmin] Failed to create poll:", error);
    },
  });

  const startElectionMutation = useMutation<
    ElectionResponseDTO,
    AppError,
    number
  >({
    mutationFn: startElection,
    onSuccess: (data) => {
      invalidateElections();
      toast.success(`Election "${data.name}" started successfully`);
      console.log("[useAdmin] Election started:", data);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to start election");
      console.error("[useAdmin] Failed to start election:", error);
    },
  });

  const completeElectionMutation = useMutation<
    ElectionResponseDTO,
    AppError,
    number
  >({
    mutationFn: completeElection,
    onSuccess: (data) => {
      invalidateElections();
      toast.success(`Election "${data.name}" completed successfully`);
      console.log("[useAdmin] Election completed:", data);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to complete election");
      console.error("[useAdmin] Failed to complete election:", error);
    },
  });

  const startPollMutation = useMutation<PollResponseDTO, AppError, number>({
    mutationFn: startPoll,
    onSuccess: (data) => {
      invalidatePolls();
      toast.success(`Poll "${data.name}" started successfully`);
      console.log("[useAdmin] Poll started:", data);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to start poll");
      console.error("[useAdmin] Failed to start poll:", error);
    },
  });

  const completePollMutation = useMutation<PollResponseDTO, AppError, number>({
    mutationFn: completePoll,
    onSuccess: (data) => {
      invalidatePolls();
      toast.success(`Poll "${data.name}" completed successfully`);
      console.log("[useAdmin] Poll completed:", data);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to complete poll");
      console.error("[useAdmin] Failed to complete poll:", error);
    },
  });

  return {
    createElection: createElectionMutation.mutate,
    isCreatingElection: createElectionMutation.isPending,
    createElectionError: createElectionMutation.error,
    createElectionResponse: createElectionMutation.data,

    createPoll: createPollMutation.mutate,
    isCreatingPoll: createPollMutation.isPending,
    createPollError: createPollMutation.error,
    createPollResponse: createPollMutation.data,

    startElection: startElectionMutation.mutate,
    isStartingElection: startElectionMutation.isPending,
    startElectionError: startElectionMutation.error,
    startElectionResponse: startElectionMutation.data,

    completeElection: completeElectionMutation.mutate,
    isCompletingElection: completeElectionMutation.isPending,
    completeElectionError: completeElectionMutation.error,
    completeElectionResponse: completeElectionMutation.data,

    startPoll: startPollMutation.mutate,
    isStartingPoll: startPollMutation.isPending,
    startPollError: startPollMutation.error,
    startPollResponse: startPollMutation.data,

    completePoll: completePollMutation.mutate,
    isCompletingPoll: completePollMutation.isPending,
    completePollError: completePollMutation.error,
    completePollResponse: completePollMutation.data,
  };
};
