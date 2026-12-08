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
  const res = await api.post<ElectionResponseDTO>("/Admin/elections", dto);
  return res.data;
};

export const createPoll = async (
  dto: PollCreateRequestDTO,
): Promise<PollResponseDTO> => {
  const res = await api.post<PollResponseDTO>("/Admin/polls", dto);
  return res.data;
};

export const startElection = async (
  electionId: number,
): Promise<ElectionResponseDTO> => {
  const res = await api.patch<ElectionResponseDTO>(
    `/Admin/elections/${electionId}/start`,
  );
  return res.data;
};

export const completeElection = async (
  electionId: number,
): Promise<ElectionResponseDTO> => {
  const res = await api.patch<ElectionResponseDTO>(
    `/Admin/elections/${electionId}/complete`,
  );
  return res.data;
};

export const startPoll = async (pollId: number): Promise<PollResponseDTO> => {
  const res = await api.patch<PollResponseDTO>(`/Admin/polls/${pollId}/start`);
  return res.data;
};

export const completePoll = async (
  pollId: number,
): Promise<PollResponseDTO> => {
  const res = await api.patch<PollResponseDTO>(
    `/Admin/polls/${pollId}/complete`,
  );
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
  const res = await api.get<any>("/Admin/systemAuditLogs", {
    params: {
      actionTypesEnum: params?.actionTypesEnum,
      adminId: params?.adminId,
      pageNumber,
      pageSize,
    },
  });

  return res.data;
};
