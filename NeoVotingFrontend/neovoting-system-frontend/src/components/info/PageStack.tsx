import type { ReactNode } from "react";

type PageStackMaxWidth = "md" | "lg" | "xl" | "2xl" | "5xl" | "full";
type PageStackGap = "sm" | "md" | "lg";

type PageStackProps = {
  children: ReactNode;
  maxWidth?: PageStackMaxWidth;
  gap?: PageStackGap;
};

const maxWidthStyles: Record<PageStackMaxWidth, string> = {
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "5xl": "max-w-5xl",
  full: "max-w-full",
};

const gapStyles: Record<PageStackGap, string> = {
  sm: "gap-3",
  md: "gap-5 sm:gap-6",
  lg: "gap-6 sm:gap-8",
};

export const PageStack = ({
  children,
  maxWidth = "xl",
  gap = "md",
}: PageStackProps) => {
  return (
    <div
      className={`mx-auto flex w-full flex-col ${maxWidthStyles[maxWidth]} ${gapStyles[gap]}`}
    >
      {children}
    </div>
  );
};
