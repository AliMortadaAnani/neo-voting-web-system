import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { Navbar, type NavItem } from "./Navbar";
import { Footer } from "./Footer";
import { Button } from "./Button";
import { useGoBack } from "../../hooks/useUtils";

type PublicLayoutProps = {
  children: ReactNode;
};

const publicItems: NavItem[] = [
  { label: "Login", to: "/login" },
  { label: "About", to: "/about" },
];

export const PublicLayout = ({ children }: PublicLayoutProps) => {
  const handleBack = useGoBack();
  const { pathname } = useLocation();

  const showBackButton = pathname !== "/login";

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar items={publicItems} />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 pt-3 pb-6 sm:px-6 sm:pt-4 lg:px-8">
        {showBackButton && (
          <div className="mb-2 flex justify-end">
            <Button
              label="← Return"
              onClick={handleBack}
              color="stone"
              size="sm"
            />
          </div>
        )}
        {children}
      </main>

      <Footer items={publicItems} />
    </div>
  );
};
