type LoadingSpinnerProps = {
  label?: string;
  fullScreen?: boolean;
};

export const LoadingSpinner = ({
  label = "Loading...",
  fullScreen = true,
}: LoadingSpinnerProps) => {
  return (
    <div
      className={`flex w-full flex-col items-center justify-center gap-3 px-4 ${
        fullScreen ? "min-h-screen bg-gray-50" : "py-12"
      }`}
    >
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent sm:h-10 sm:w-10" />

      <p className="text-center text-sm font-medium text-gray-600 sm:text-base">
        {label}
      </p>
    </div>
  );
};
