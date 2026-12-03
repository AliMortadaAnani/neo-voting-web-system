import type { ChangeEvent } from "react";
import { Button } from "../general/Button";
import { LoadingSpinner } from "../general/LoadingSpinner";
import { ServerErrorState } from "../general/ServerErrorState";
import { InputField } from "../forms/InputField";
import { SelectField, type SelectOption } from "../forms/SelectField";
import { SimpleTable, type TableAction, type TableColumn } from "./SimpleTable";
import type { PagedResult } from "../../types/citizen.types";
import type { AppError } from "../../api/api";

const pageSizeOptions: SelectOption[] = [
  { value: 5, label: "5 per page" },
  { value: 10, label: "10 per page" },
  { value: 15, label: "15 per page" },
  { value: 20, label: "20 per page" },
];

type PagedTableProps<T> = {
  title?: string;
  columns: TableColumn<T>[];
  data: T[] | undefined;
  meta?: PagedResult<T>;
  isFetching: boolean;
  isError: boolean;
  error?: AppError | null;
  onRetry?: () => void;
  page: number;
  pageSize: number;
  setPage: (page: number) => void;
  setPageSize: (size: number) => void;
  recordPaths?: TableAction[]; //where will the actions take user to
  recordKey?: keyof T; //what internal data will be passed to the (action page), e.g. id, name, etc.
};

export const PagedTable = <T,>({
  title,
  columns,
  data,
  meta,
  isFetching,
  isError,
  error,
  onRetry,
  page,
  pageSize,
  setPage,
  setPageSize,
  recordPaths,
  recordKey,
}: PagedTableProps<T>) => {
  if (isError) {
    return (
      <ServerErrorState error={error} fullScreen={false} onRetry={onRetry} />
    );
  }

  if (!data) {
    return <LoadingSpinner fullScreen={false} label="Loading records..." />;
  }

  const currentPage = meta?.currentPage ?? page;
  const totalPages = Math.max(1, meta?.totalPages ?? 1);
  const totalCount = meta?.totalCount ?? data.length;
  const hasPrevious = meta?.hasPreviousPage ?? currentPage > 1;
  const hasNext = meta?.hasNextPage ?? currentPage < totalPages;

  const handlePageSizeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setPageSize(Number(e.target.value));
    setPage(1);
  };

  const handlePageInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const parsed = Number(e.target.value);
    if (!parsed || parsed < 1) {
      setPage(1);
      return;
    }
    setPage(Math.min(parsed, totalPages));
  };

  return (
    <div className="w-full space-y-4">
      {/* Header & Page Controls */}
      <div className="flex flex-col gap-4 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
        <div>
          {title && (
            <h2 className="text-xl font-bold tracking-tight text-red-600 sm:text-2xl">
              {title}
            </h2>
          )}
          <p className="mt-0.5 text-xs font-semibold tracking-wider text-emerald-700 uppercase">
            Page {currentPage} of {totalPages} • {totalCount} total records
          </p>
        </div>

        {/* Previous / Next Pagination */}
        <div className="flex items-center justify-between gap-3 sm:justify-center lg:justify-start">
          <Button
            label="← Previous"
            color="stone"
            size="xs"
            disabled={!hasPrevious || isFetching}
            onClick={() => setPage(currentPage - 1)}
          />

          <span className="text-xs text-stone-500 sm:text-sm">
            Page {currentPage} of {totalPages}
          </span>

          <Button
            label="Next →"
            color="stone"
            size="xs"
            disabled={!hasNext || isFetching}
            onClick={() => setPage(currentPage + 1)}
          />
        </div>

        <div className="flex flex-wrap items-end justify-center gap-3 lg:justify-end">
          <div className="w-24">
            <InputField
              label="Page"
              type="number"
              min={1}
              max={totalPages}
              value={page}
              onChange={handlePageInputChange}
            />
          </div>

          <div className="w-36">
            <SelectField
              label="Page Size"
              options={pageSizeOptions}
              value={pageSize}
              onChange={handlePageSizeChange}
            />
          </div>
        </div>
      </div>

      {/* Background Refetch Indicator */}
      {isFetching && (
        <p className="text-xs font-medium text-stone-500">Refreshing...</p>
      )}

      {/* Table */}
      <SimpleTable<T>
        columns={columns}
        data={data}
        recordPaths={recordPaths}
        recordKey={recordKey}
      />
    </div>
  );
};
