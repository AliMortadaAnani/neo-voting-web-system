import type { AppError } from "../../api/api";
import { Button } from "./Button";

type ServerErrorStateProps = {
  error?: AppError | null;
  fullScreen?: boolean;
  onRetry?: () => void;
};

export const ServerErrorState = ({
  error,
  fullScreen = true,
  onRetry,
}: ServerErrorStateProps) => {
  const isOffline = error?.status === 0;
  const title = isOffline ? "Server Unreachable" : "Server Error";
  const message = isOffline
    ? "Unable to connect to the backend server. Please make sure the API is active."
    : error?.message ||
      "An unexpected error occurred while communicating with the server.";

  const handleRetry = () => {
    if (onRetry) {
      onRetry();
    } else {
      window.location.reload();
    }
  };

  return (
    <div
      className={`flex w-full items-center justify-center px-4 ${
        fullScreen ? "min-h-screen bg-gray-50" : "py-12"
      }`}
    >
      <div className="w-full max-w-md rounded-xl border border-stone-300 bg-white p-5 text-center shadow-sm sm:p-6 lg:p-8">
        <h2 className="text-base font-bold text-red-600 sm:text-lg">{title}</h2>

        <p className="mt-2 text-xs text-gray-600 sm:text-sm">{message}</p>

        <div className="mt-5 sm:mt-6">
          <Button
            label="Try Again"
            onClick={handleRetry}
            color="green"
            size="md"
          />
        </div>
      </div>
    </div>
  );
};
