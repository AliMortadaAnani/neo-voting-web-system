import type { ComponentProps } from "react";

type InputFieldProps = ComponentProps<"input"> & {
  label?: string;
  error?: string;
};

export const InputField = ({
  label,
  error,
  id,
  className = "",
  disabled,
  ...props
}: InputFieldProps) => {
  const inputId = id || props.name;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-xs font-semibold tracking-wider text-stone-700 uppercase"
        >
          {label}
        </label>
      )}

      <input
        id={inputId}
        disabled={disabled}
        {...props}
        className={`w-full rounded-lg border px-3 py-2 text-sm text-stone-900 placeholder-stone-400 transition-colors read-only:cursor-default read-only:bg-stone-50 read-only:text-stone-600 focus:outline-none sm:px-3.5 sm:py-2.5 ${
          disabled ? "cursor-not-allowed bg-stone-50 opacity-75" : "bg-white"
        } ${
          error
            ? "border-red-500 focus:border-red-600 focus:ring-1 focus:ring-red-600"
            : "border-stone-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
        } ${className}`}
      />

      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>
      )}
    </div>
  );
};
