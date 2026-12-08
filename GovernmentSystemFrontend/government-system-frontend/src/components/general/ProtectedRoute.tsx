import { Navigate, Outlet } from "react-router-dom";
import { useAuthCheck } from "../../hooks/useAuth";
import { ServerErrorState } from "./ServerErrorState";
import { ProtectedLayout } from "./ProtectedLayout";
import { LoadingSpinner } from "./LoadingSpinner";

export const ProtectedRoute = () => {
  const { isAuthenticated, isCheckingAuth, isAuthError, authError, user } =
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

  if (!isAuthenticated || !user || (isAuthError && authError?.status === 401)) {
    return <Navigate to="/login" replace />;
  }

  return (
    <ProtectedLayout user={user}>
      <Outlet />
    </ProtectedLayout>
  );
};
