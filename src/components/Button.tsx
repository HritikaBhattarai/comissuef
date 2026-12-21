
import type { ButtonProps } from "../types/ButtonProps";

// Reusable Button component.
const Button = ({
  children,
  type = "button",
  variant = "primary",
  disabled = false,
  onClick,
}: ButtonProps) => {

  // Common styles shared by both button variants.
  const baseStyle =
    "w-full cursor-pointer rounded-lg px-4 py-3 font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50";

  // Different styles depending on the selected variant.
  const variantStyle =
    variant === "primary"
      ? "bg-green-800 text-white hover:bg-green-900"
      : "border border-green-800 text-green-800 hover:bg-green-50";

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseStyle} ${variantStyle}`}
    >
      {children}
    </button>
  );
};

export default Button;
