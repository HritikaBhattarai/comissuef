
import type { InputProps } from "../types/InputProps";

// Reusable Input component.
const Input = ({
  label,
  type = "text",
  name,
  placeholder,
  value,
  required = false,
  error,
  onChange,
}: InputProps) => {
  return (
    <div className="w-full">

      {/* Displays the input label. */}
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-gray-700"
      >
        {label}
      </label>

      {/* Accepts the user's input. */}
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
      />

      {/* Displays validation error when available. */}
      {error && (
        <p className="mt-1 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
