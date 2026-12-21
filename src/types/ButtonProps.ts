import type { ReactNode } from "react";

// Defines the properties accepted by the Button component.
export interface ButtonProps {
  children: ReactNode;
  type?: "button" | "submit";
  variant?: "primary" | "secondary";
  disabled?: boolean;
  onClick?: () => void;
}