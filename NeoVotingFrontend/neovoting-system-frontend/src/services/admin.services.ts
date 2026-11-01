import { api } from "../api/api";
import type {
  ElectionCreateRequestDTO,
  ElectionResponseDTO,
  PagedResult,
  PollCreateRequestDTO,
  PollResponseDTO,
  SystemAuditLogResponseDTO,
} from "../types/admin.types";
import type { SystemActionType } from "../types/common.types";

export const createElection = async (
  dto: ElectionCreateRequestDTO,
): Promise<ElectionResponseDTO> => {
  console.log("[Admin] Creating election:", dto);
  const res = await api.post<ElectionResponseDTO>("/Admin/elections", dto);
  console.log("[Admin] Election created, response:", res.data);
  return res.data;
};

export const createPoll = async (
  dto: PollCreateRequestDTO,
): Promise<PollResponseDTO> => {
  console.log("[Admin] Creating poll:", dto);
  const res = await api.post<PollResponseDTO>("/Admin/polls", dto);
  console.log("[Admin] Poll created, response:", res.data);
  return res.data;
};

export const startElection = async (
  electionId: number,
): Promise<ElectionResponseDTO> => {
  console.log("[Admin] Starting election:", electionId);
  const res = await api.patch<ElectionResponseDTO>(
    `/Admin/elections/${electionId}/start`,
  );
  console.log("[Admin] Election started, response:", res.data);
  return res.data;
};

export const completeElection = async (
  electionId: number,
): Promise<ElectionResponseDTO> => {
  console.log("[Admin] Completing election:", electionId);
  const res = await api.patch<ElectionResponseDTO>(
    `/Admin/elections/${electionId}/complete`,
  );
  console.log("[Admin] Election completed, response:", res.data);
  return res.data;
};

export const startPoll = async (pollId: number): Promise<PollResponseDTO> => {
  console.log("[Admin] Starting poll:", pollId);
  const res = await api.patch<PollResponseDTO>(`/Admin/polls/${pollId}/start`);
  console.log("[Admin] Poll started, response:", res.data);
  return res.data;
};

export const completePoll = async (
  pollId: number,
): Promise<PollResponseDTO> => {
  console.log("[Admin] Completing poll:", pollId);
  const res = await api.patch<PollResponseDTO>(
    `/Admin/polls/${pollId}/complete`,
  );
  console.log("[Admin] Poll completed, response:", res.data);
  return res.data;
};

export const getPagedSystemAuditLogs = async (params?: {
  actionTypesEnum?: SystemActionType;
  adminId?: number;
  pageNumber?: number;
  pageSize?: number;
}): Promise<PagedResult<SystemAuditLogResponseDTO>> => {
  const pageNumber = params?.pageNumber ?? 1;
  const pageSize = params?.pageSize ?? 10;
  console.log("[Admin] Loading system audit logs", {
    ...params,
    pageNumber,
    pageSize,
  });

  const res = await api.get<any>("/Admin/systemAuditLogs", {
    params: {
      actionTypesEnum: params?.actionTypesEnum,
      adminId: params?.adminId,
      pageNumber,
      pageSize,
    },
  });

  const data: PagedResult<SystemAuditLogResponseDTO> =
    res.data?.value ?? res.data;
  console.log("[Admin] System audit logs loaded, response:", data);
  return data;
};
