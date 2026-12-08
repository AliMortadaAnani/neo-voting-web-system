import { Outlet } from "react-router-dom";
import { useAuthCheck } from "../../hooks/useAuth";
import { ServerErrorState } from "./ServerErrorState";
import { ProtectedLayout } from "./ProtectedLayout";
import { PublicLayout } from "./PublicLayout";
import { LoadingSpinner } from "./LoadingSpinner";

export const SharedRoute = () => {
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

  if (isAuthenticated && user && !(isAuthError && authError?.status === 401)) {
    return (
      <ProtectedLayout user={user}>
        <Outlet />
      </ProtectedLayout>
    );
  }

  return (
    <PublicLayout>
      <Outlet />
    </PublicLayout>
  );
};
