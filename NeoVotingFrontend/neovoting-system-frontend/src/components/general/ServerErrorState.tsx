import type { AppError } from "../../api/api";
import { Button } from "./Button";

type ServerErrorStateProps = {
  error?: AppError | null;
  fullScreen?: boolean;
  onRetry?: () => void;
  showRetry?: boolean;
};

export const ServerErrorState = ({
  error,
  fullScreen = false,
  onRetry,
  showRetry = false,
}: ServerErrorStateProps) => {
  const isOffline = error?.status === 0;

  const getTitle = () => {
    if (isOffline) return "Server Unreachable or Offline";
    if (fullScreen) return "Server Error";
    if (error?.status === 400) return "Bad Request";
    if (error?.status === 401) return "Unauthorized Access";
    if (error?.status === 403) return "Forbidden Access";
    if (error?.status === 404) return "Record or Data Not Found";
    if (error?.status === 409) return "Conflict Error";
    if (error?.status === 429) return "Too Many Requests";
    if (error?.status === 500) return "Internal Server Error";
    if (error?.status && error.status < 500) return "Request Failed";
    return "Unable to Load Data";
  };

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
        <h2 className="text-base font-bold text-red-600 sm:text-lg">
          {getTitle()}
        </h2>

        <p className="mt-2 text-xs text-stone-600 sm:text-sm">{message}</p>

        {showRetry && (
          <div className="mt-5 sm:mt-6">
            <Button
              label="Try Again"
              onClick={handleRetry}
              color="red"
              size="xs"
            />
          </div>
        )}
      </div>
    </div>
  );
};
