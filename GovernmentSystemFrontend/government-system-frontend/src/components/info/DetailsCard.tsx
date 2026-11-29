import type { ReactNode } from "react";

export type DetailRow = {
  label: string;
  value: ReactNode;
};

type DetailsCardProps = {
  title: string;
  subtitle?: string;
  rows: DetailRow[];
  action?: ReactNode;
};

export const DetailsCard = ({
  title,
  subtitle,
  rows,
  action,
}: DetailsCardProps) => {
  return (
    <section className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6 lg:p-8">
      <div className="mb-4 border-b border-stone-200 pb-4 sm:mb-5">
        <h2 className="text-lg font-bold text-red-600 sm:text-xl">{title}</h2>
        {subtitle && (
          <p className="mt-1 text-xs font-semibold tracking-wider text-emerald-700 uppercase">
            {subtitle}
          </p>
        )}
      </div>

      <dl className="divide-y divide-stone-100">
        {rows.map((row) => (
          <div
            key={row.label}
            className="py-3 sm:grid sm:grid-cols-3 sm:gap-4 sm:py-3.5"
          >
            <dt className="text-xs font-semibold tracking-wider text-stone-500 uppercase sm:self-center">
              {row.label}
            </dt>
            <dd className="mt-1 text-sm font-medium break-words text-stone-900 sm:col-span-2 sm:mt-0">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      {action && (
        <div className="mt-5 flex justify-end border-t border-stone-200 pt-4 sm:mt-6">
          {action}
        </div>
      )}
    </section>
  );
};
