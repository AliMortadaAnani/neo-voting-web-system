import { Link, NavLink } from "react-router-dom";
import { Button } from "./Button";
import type { AuthResponseDTO } from "../../types/auth.types";

export type NavItem = {
  label: string;
  to: string;
};

type NavbarProps = {
  items: NavItem[];
  user?: AuthResponseDTO; //for protected routes
  onLogout?: () => void; //for protected routes
  isLoggingOut?: boolean; //for protected routes
};

export const Navbar = ({
  items,
  user,
  onLogout,
  isLoggingOut,
}: NavbarProps) => {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200 bg-white px-3 shadow-sm sm:px-6 lg:px-8">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2">
        {/* Left: Brand + Nav Links */}
        <div className="flex items-center gap-3 sm:gap-6 lg:gap-8">
          <Link
            to="/dashboard"
            className="shrink-0 font-bold tracking-tight text-red-600"
          >
            <span className="text-sm sm:hidden">GRS</span>
            <span className="hidden text-sm sm:inline lg:text-base">
              Government Registration System
            </span>
          </Link>

          <nav className="flex items-center gap-2.5 sm:gap-5">
            {items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-xs font-medium whitespace-nowrap transition-colors sm:text-sm ${
                    isActive
                      ? "border-b-2 border-emerald-600 pb-0.5 font-bold text-emerald-700"
                      : "text-gray-600 hover:text-emerald-600"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Right: User Info + Logout + Flag */}
        <div className="flex items-center gap-2 sm:gap-4 lg:gap-6">
          {user && (
            <>
              {/* User Info : hidden on small screens */}
              <div className="hidden text-right md:block">
                <p className="text-xs font-semibold text-stone-800 sm:text-sm">
                  {user.username}
                </p>
                <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                  {user.role}
                </span>
              </div>
              {/* Logout Button : always visible */}
              <Button
                label="Logout"
                onClick={onLogout}
                color="red"
                size="sm"
                isLoading={isLoggingOut}
              />
            </>
          )}

          <Link to="/about" className="shrink-0">
            <img
              src="/lebanon-flag.svg"
              alt="Lebanese Flag"
              className="h-5 w-7 rounded border border-stone-200 object-cover shadow-sm sm:h-6 sm:w-9"
            />
          </Link>
        </div>
      </div>
    </header>
  );
};
