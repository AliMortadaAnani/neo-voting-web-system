type ButtonColor = "green" | "red" | "stone";
type ButtonSize = "sm" | "md" | "lg" | "xs";
type ButtonType = "button" | "submit" | "reset";

type ButtonProps = {
  label: string;
  onClick?: () => void;
  type?: ButtonType;
  color?: ButtonColor;
  size?: ButtonSize;
  disabled?: boolean;
  isLoading?: boolean;
};

const colorStyles: Record<ButtonColor, string> = {
  green: "bg-emerald-600 hover:bg-emerald-700 text-white",
  red: "bg-red-600 hover:bg-red-700 text-white",
  stone: "bg-stone-100 hover:bg-stone-200 text-stone-800",
};

const sizeStyles: Record<ButtonSize, string> = {
  xs: "px-2 py-1 text-xs sm:px-3 sm:py-1.5 sm:text-sm",
  sm: "px-3 py-1.5 text-xs sm:text-sm",
  md: "px-4 py-2 text-sm sm:px-5 sm:py-2.5",
  lg: "px-5 py-2.5 text-sm sm:px-6 sm:py-3 sm:text-base",
};

export const Button = ({
  label,
  onClick,
  type = "button",
  color = "green",
  size = "md",
  disabled = false,
  isLoading = false,
}: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`inline-flex cursor-pointer items-center justify-center rounded-lg font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${colorStyles[color]} ${sizeStyles[size]}`}
    >
      {label}
    </button>
  );
};
