import { Navigate, Outlet } from "react-router-dom";
import { useAuthContext } from "../../contexts/AuthContext";
import { ProtectedLayout } from "./ProtectedLayout";
import { ROLE_HOME } from "../../types/common.types";
import type { RoleType } from "../../types/common.types";

type ProtectedRouteProps = {
  allowedRoles?: RoleType[];
};

export const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
  const { user } = useAuthContext();

  // 1. Not authenticated: bounce to login
  if (!user || !user.role) {
    return <Navigate to="/login" replace />;
  }

  // 2. Role mismatch: bounce to their own dedicated role portal
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const home = ROLE_HOME[user.role]
      ? `${ROLE_HOME[user.role]}/dashboard`
      : "/login";
    return <Navigate to={home} replace />;
  }

  // 3. Authenticated & Authorized: render layout
  return (
    <ProtectedLayout user={user}>
      <Outlet />
    </ProtectedLayout>
  );
};
