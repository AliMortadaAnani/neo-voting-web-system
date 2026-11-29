import { Link } from "react-router-dom";

type FeatureCardProps = {
  label: string;
  link: string;
  description?: string;
};

export const FeatureCard = ({ label, link, description }: FeatureCardProps) => {
  return (
    <Link
      to={link}
      className="group block w-full rounded-xl border border-stone-200 bg-white px-4 py-3.5 shadow-sm transition-all duration-150 ease-in-out hover:border-emerald-600 hover:bg-emerald-50/40 hover:shadow-md active:scale-[0.99] active:bg-emerald-100/60 sm:px-5 sm:py-4 lg:px-6 lg:py-5"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <span className="block text-sm font-semibold text-stone-800 transition-colors group-hover:text-emerald-700 sm:text-base">
            {label}
          </span>

          {description && (
            <p className="mt-0.5 text-xs text-stone-500 sm:text-sm">
              {description}
            </p>
          )}
        </div>

        <span className="shrink-0 text-lg font-bold text-stone-400 transition-all group-hover:translate-x-1 group-hover:text-emerald-600 sm:text-xl">
          →
        </span>
      </div>
    </Link>
  );
};
