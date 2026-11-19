// --- Generic Pagination Contract ---
export type PagedResult<T> = {
  data: T[];
  currentPage: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

// --- Enums serialized as string unions by backend JsonStringEnumConverter ---

export const Governorate = {
  Beirut: "Beirut",
  MountLebanon: "MountLebanon",
  South: "South",
  East: "East",
  North: "North",
} as const;
export type Governorate = (typeof Governorate)[keyof typeof Governorate];

export const RoleType = {
  Admin: "Admin",
  Voter: "Voter",
  Candidate: "Candidate",
} as const;
export type RoleType = (typeof RoleType)[keyof typeof RoleType];

export const Status = {
  Upcoming: "Upcoming",
  Voting: "Voting",
  Completed: "Completed",
} as const;
export type Status = (typeof Status)[keyof typeof Status];

export const SystemActionType = {
  ADMIN_CREATED_ELECTION: "ADMIN_CREATED_ELECTION",
  ADMIN_STARTED_ELECTION_VOTING_PHASE: "ADMIN_STARTED_ELECTION_VOTING_PHASE",
  ADMIN_ENDED_ELECTION_VOTING_PHASE: "ADMIN_ENDED_ELECTION_VOTING_PHASE",
  ADMIN_CREATED_POLL: "ADMIN_CREATED_POLL",
  ADMIN_STARTED_POLL: "ADMIN_STARTED_POLL",
  ADMIN_ENDED_POLL: "ADMIN_ENDED_POLL",
} as const;
export type SystemActionType =
  (typeof SystemActionType)[keyof typeof SystemActionType];

export type UserClaims = {
  role: RoleType;
  appUserId: number; // all users must have an application user ID
  accountId?: number | null; // only voters and candidates have an account ID, admins do not
  username: string;
};

// Map each role to its dedicated home portal
export const ROLE_HOME: Record<RoleType, string> = {
  Admin: "/admin",
  Voter: "/voter",
  Candidate: "/candidate",
};
