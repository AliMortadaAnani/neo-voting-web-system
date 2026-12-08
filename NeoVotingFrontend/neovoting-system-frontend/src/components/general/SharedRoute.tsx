import { Outlet } from "react-router-dom";
import { useAuthContext } from "../../contexts/AuthContext";
import { ProtectedLayout } from "./ProtectedLayout";
import { PublicLayout } from "./PublicLayout";

export const SharedRoute = () => {
  const { user } = useAuthContext();

  if (user && user.role) {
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
