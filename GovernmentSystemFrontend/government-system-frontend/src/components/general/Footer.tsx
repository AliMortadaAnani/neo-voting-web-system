import { Link } from "react-router-dom";
import type { NavItem } from "./Navbar";

type FooterProps = {
  items: NavItem[];
};

export const Footer = ({ items }: FooterProps) => {
  return (
    <footer className="border-t border-stone-200 bg-white px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <p className="text-xs font-medium text-gray-500">
          Republic of Lebanon - Mock Government Registration System
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {items.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-xs font-medium text-gray-600 transition-colors hover:text-emerald-700"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
};
