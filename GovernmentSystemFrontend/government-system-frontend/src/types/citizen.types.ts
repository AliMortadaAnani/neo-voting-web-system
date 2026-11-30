import { z } from "zod";
import {
  createCitizenFormSchema,
  updateCitizenFormSchema,
  fetchCitizenFormSchema,
} from "../schemas/citizen.schemas";
export const Governorate = {
  Beirut: 1,
  MountLebanon: 2,
  South: 3,
  East: 4,
  North: 5,
} as const;

export type Governorate = (typeof Governorate)[keyof typeof Governorate];

export const GOVERNORATE_NAMES: Record<number, string> = {
  [Governorate.Beirut]: "Beirut",
  [Governorate.MountLebanon]: "Mount Lebanon",
  [Governorate.South]: "South",
  [Governorate.East]: "East",
  [Governorate.North]: "North",
};

export const GOVERNORATE_OPTIONS = Object.entries(GOVERNORATE_NAMES).map(
  ([value, label]) => ({
    value: Number(value),
    label,
  }),
);

export const GENDER_OPTIONS = [
  { value: "M", label: "Male" },
  { value: "F", label: "Female" },
];
export type CitizenResponseDTO = {
  id: number;
  nationalId: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string; // ISO string YYYY-MM-DD
  governorate: Governorate;
  gender: "M" | "F" | string;
};

export type PagedResult<T> = {
  data: T[];
  currentPage: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

export type CitizenCreateRequestDTO = z.infer<typeof createCitizenFormSchema>;
export type CitizenUpdateRequestDTO = z.infer<typeof updateCitizenFormSchema>;
export type CitizenFetchRequestDTO = z.infer<typeof fetchCitizenFormSchema>;
