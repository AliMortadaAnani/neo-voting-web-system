import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { Navbar, type NavItem } from "./Navbar";
import { Footer } from "./Footer";
import { LoadingSpinner } from "./LoadingSpinner";
import { Button } from "./Button";
import { useAuth } from "../../hooks/useAuth";
import { useGoBack } from "../../hooks/useUtils";
import type { AuthResponseDTO } from "../../types/auth.types";

type ProtectedLayoutProps = {
  children: ReactNode;
  user: AuthResponseDTO;
};

const protectedItems: NavItem[] = [
  { label: "Dashboard", to: "/dashboard" },
  { label: "Citizens", to: "/citizens" },
  { label: "Voters", to: "/voters" },
  { label: "Candidates", to: "/candidates" },
  { label: "About", to: "/about" },
];

export const ProtectedLayout = ({ children, user }: ProtectedLayoutProps) => {
  const { logout, isLoggingOut } = useAuth();
  const handleBack = useGoBack();
  const { pathname } = useLocation();

  const showBackButton = pathname !== "/";

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar
        items={protectedItems}
        user={user}
        onLogout={() => logout()}
        isLoggingOut={isLoggingOut}
      />

      {isLoggingOut ? (
        <main className="flex flex-1 items-center justify-center px-4">
          <LoadingSpinner label="Logging out..." fullScreen={false} />
        </main>
      ) : (
        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 pt-3 pb-6 sm:px-6 sm:pt-4 lg:px-8">
          {showBackButton && (
            <div className="flex justify-end">
              <Button
                label="← Return"
                onClick={handleBack}
                color="green"
                size="xs"
              />
            </div>
          )}
          {children}
        </main>
      )}

      <Footer items={protectedItems} />
    </div>
  );
};
