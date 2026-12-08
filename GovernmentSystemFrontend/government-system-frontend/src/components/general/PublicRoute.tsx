import { Navigate, Outlet } from "react-router-dom";
import { useAuthCheck } from "../../hooks/useAuth";
import { ServerErrorState } from "./ServerErrorState";
import { LoadingSpinner } from "./LoadingSpinner";
import { PublicLayout } from "./PublicLayout";

export const PublicRoute = () => {
  const { isAuthenticated, isCheckingAuth, isAuthError, authError } =
    useAuthCheck();

  if (isCheckingAuth) {
    return (
      <LoadingSpinner label="Checking authentication..." fullScreen={true} />
    );
  }

  if (isAuthError && authError?.status !== 401) {
    return (
      <ServerErrorState error={authError} fullScreen={true} showRetry={true} />
    );
  }

  if (isAuthenticated && !(isAuthError && authError?.status === 401)) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <PublicLayout>
      <Outlet />
    </PublicLayout>
  );
};
