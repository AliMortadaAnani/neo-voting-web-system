import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";

export type TableAction = {
  label: string;
  to: string;
};

export type ColumnVisibility = "mobile" | "tablet" | "desktop";

export type TableColumn<T> =
  | keyof T
  | {
      key: keyof T;
      header?: string;
      render?: (row: T) => ReactNode;
      visibleFrom?: ColumnVisibility;
    };

const visibilityStyles: Record<ColumnVisibility, string> = {
  mobile: "",
  tablet: "hidden sm:table-cell",
  desktop: "hidden lg:table-cell",
};

type SimpleTableProps<T> = {
  columns: TableColumn<T>[];
  data: T[];
  recordPaths?: TableAction[];
  recordKey?: keyof T;
};

export const SimpleTable = <T,>({
  columns,
  data,
  recordPaths,
  recordKey,
}: SimpleTableProps<T>) => {
  const [openRow, setOpenRow] = useState<number | null>(null);

  const hasActions = Boolean(recordPaths && recordPaths.length > 0);
  const totalColSpan = columns.length + (hasActions ? 1 : 0);

  const toggleRow = (rowIndex: number) => {
    setOpenRow((current) => (current === rowIndex ? null : rowIndex));
  };

  const closeMenu = () => setOpenRow(null);

  return (
    <div className="w-full rounded-xl border border-stone-200 bg-white shadow-sm">
      {/* Overlay to close the menu when clicking outside */}
      {openRow !== null && (
        <div className="fixed inset-0 z-20" onClick={closeMenu} />
      )}

      <div className="min-h-40 overflow-x-auto pb-4">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="border-b border-stone-200 bg-stone-50 text-[11px] font-semibold tracking-wider text-stone-500 uppercase">
            <tr>
              {columns.map((col) => {
                const key = typeof col === "object" ? col.key : col;
                const header =
                  typeof col === "object" && col.header
                    ? col.header
                    : String(key);
                const visibleFrom =
                  typeof col === "object" && col.visibleFrom
                    ? col.visibleFrom
                    : "mobile";

                return (
                  <th
                    key={String(key)}
                    className={`px-3 py-2.5 whitespace-nowrap sm:px-4 sm:py-3 lg:px-5 lg:py-3.5 ${visibilityStyles[visibleFrom]}`}
                  >
                    {header}
                  </th>
                );
              })}

              {hasActions && (
                <th className="px-3 py-2.5 text-right whitespace-nowrap sm:px-4 sm:py-3 lg:px-5 lg:py-3.5">
                  Actions
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-stone-100">
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={totalColSpan}
                  className="px-4 py-8 text-center text-stone-500"
                >
                  No records found.
                </td>
              </tr>
            ) : (
              data.map((row, rowIndex) => {
                const isOpen = openRow === rowIndex;
                const isNearBottom =
                  data.length > 2 && rowIndex >= data.length - 2;
                const stateId = recordKey ? row[recordKey] : undefined;

                return (
                  <tr
                    key={rowIndex}
                    className="transition-colors hover:bg-stone-50/75"
                  >
                    {columns.map((col) => {
                      const key = typeof col === "object" ? col.key : col;
                      const value =
                        typeof col === "object" && col.render
                          ? col.render(row)
                          : (row[key] as ReactNode);
                      const visibleFrom =
                        typeof col === "object" && col.visibleFrom
                          ? col.visibleFrom
                          : "mobile";

                      return (
                        <td
                          key={String(key)}
                          className={`px-3 py-2.5 whitespace-nowrap text-stone-800 sm:px-4 sm:py-3 lg:px-5 lg:py-3.5 ${visibilityStyles[visibleFrom]}`}
                        >
                          {value}
                        </td>
                      );
                    })}

                    {hasActions && (
                      <td
                        className={`relative px-3 py-2.5 text-right sm:px-4 sm:py-3 lg:px-5 lg:py-3.5 ${
                          isOpen ? "z-30" : "z-0"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleRow(rowIndex)}
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-800 focus:outline-none"
                        >
                          <span className="text-base leading-none font-bold">
                            ⋯
                          </span>
                        </button>

                        {isOpen && (
                          <div
                            className={`absolute right-3 z-40 min-w-36 rounded-lg border border-stone-200 bg-white py-1 shadow-lg sm:right-4 ${
                              isNearBottom
                                ? "bottom-full mb-1.5"
                                : "top-full mt-1.5"
                            }`}
                          >
                            {recordPaths!.map((action) => (
                              <Link
                                key={action.to}
                                to={action.to}
                                state={
                                  stateId !== undefined
                                    ? { id: stateId }
                                    : undefined
                                }
                                onClick={closeMenu}
                                className="block px-4 py-2 text-left text-xs font-semibold text-stone-700 transition-colors hover:bg-emerald-50 hover:text-emerald-700"
                              >
                                {action.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
