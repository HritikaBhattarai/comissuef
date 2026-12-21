
// Defines the properties accepted by the Input component.
export interface InputProps {
  label: string;
  type?: "text" | "email" | "password";
  name: string;
  placeholder?: string;
  value: string;
  required?: boolean;
  error?: string;
  onChange: (value: string) => void;
}
