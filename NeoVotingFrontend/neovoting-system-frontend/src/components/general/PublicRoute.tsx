import { Navigate, Outlet } from "react-router-dom";
import { useAuthContext } from "../../contexts/AuthContext";
import { PublicLayout } from "./PublicLayout";
import { ROLE_HOME } from "../../types/common.types";

export const PublicRoute = () => {
  const { user } = useAuthContext();

  // 1. Unauthenticated: render public layout (Login, Register, etc.)
  if (!user || !user.role) {
    return (
      <PublicLayout>
        <Outlet />
      </PublicLayout>
    );
  }

  // 2. Authenticated: redirect directly to their role-specific home
  const home = ROLE_HOME[user.role]
    ? `${ROLE_HOME[user.role]}/dashboard`
    : "/about";
  return <Navigate to={home} replace />;
};
