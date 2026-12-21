import { useState } from "react"; 
import Button from "../components/Button"; 
import Input from "../components/Input"; 

// will allow only the given 3 roles to be selected
type AccountRole = "Citizen" | "Staff" | "Manager";

// defines the structure of the response received from Rails.
interface LoginResponse {
  message: string;
  user?: {
    id: number;
    name: string;
    email: string;
    role: string;
  };
  token?: string;
}

const Login = () => {
  // Store the selected role,email and password also whether the user wants to stay signed in .
  const [role, setRole] = useState<AccountRole>("Citizen"); // to store selected acc role(citizen, staff or manager)
  const [email, setEmail] = useState(""); //to store email address
  const [password, setPassword] = useState(""); //to sore password
  const [keepSignedIn, setKeepSignedIn] = useState(false);

  // Store success, error, and loading states.
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle login for all three roles.
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      // Send login details to the Rails API. i.e. email and password to rails
      const response = await fetch("http://127.0.0.1:3000/api/v1/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data: LoginResponse = await response.json();

      // Check whether login was successful.
      if (!response.ok || !data.user || !data.token) {
        setError(data.message || "Login failed.");
        return;
      }

      // Match the selected role with the actual backend role.
      const roleMap: Record<AccountRole, string> = {
        Citizen: "citizen",
        Staff: "department_staff",
        Manager: "department_manager",
      };

      if (data.user.role !== roleMap[role]) {
        setError("Your account does not match the selected role.");
        return;
      }

      // Store the authentication token.
      const storage = keepSignedIn ? localStorage : sessionStorage;
      storage.setItem("token", data.token);
      storage.setItem("user", JSON.stringify(data.user));

      // Select the correct dashboard.
      const dashboardRoutes: Record<string, string> = {
        citizen: "/citizen/dashboard",
        department_staff: "/staff/dashboard",
        department_manager: "/manager/dashboard",
      };

      // Show success before redirecting.
      setSuccess("Login successful! Redirecting to your dashboard...");

      window.setTimeout(() => {
        window.location.href = dashboardRoutes[data.user!.role];
      }, 1500);

    } catch {
      setError("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6FAF7]">
      {/* Header and logo. */}
      <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6 md:px-12">
        <div>
          <h1 className="text-xl font-bold text-green-900">ComIssue</h1>
          <p className="text-xs text-gray-500">
            Kathmandu Metropolitan City
          </p>
        </div>

        <a href="/" className="cursor-pointer text-sm font-medium text-green-800 hover:underline">
          Back to Home
        </a>
      </header>

      {/* Login form. */}
      <main className="flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900">
            {role === "Citizen"
              ? "Welcome back, Citizen!"
              : role === "Staff"
              ? "Welcome back, Department Staff!"
              : "Welcome back, Department Manager!"}
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Select your portal role and enter your credentials to continue.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {/* Select account role. */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Account Role
              </label>

              <div className="grid grid-cols-3 rounded-lg bg-gray-100 p-1">
                {(["Citizen", "Staff", "Manager"] as AccountRole[]).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setRole(item);
                      setError("");
                      setSuccess("");
                    }}
                    className={`cursor-pointer rounded-md px-2 py-2 text-xs font-medium ${
                      role === item
                        ? "bg-green-800 text-white"
                        : "text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Email input. */}
            <Input
              label="Email Address"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={email}
              onChange={setEmail}
              required
            />

            {/* Password input. */}
            <div>
              <Input
                label="Password"
                type="password"
                name="password"
                placeholder="Enter your password"
                value={password}
                onChange={setPassword}
                required
              />

              <div className="mt-2 text-right">
                <button
                  type="button"
                  className="cursor-pointer text-sm font-medium text-green-800 hover:underline"
                >
                  Forgot password?
                </button>
              </div>
            </div>

            {/* Remember login on this device. */}
            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input
                type="checkbox"
                checked={keepSignedIn}
                onChange={(e) => setKeepSignedIn(e.target.checked)}
                className="accent-green-800"
              />
              Keep me signed in on this device
            </label>

            {/* Display success or error messages. */}
            {success && (
              <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                {success}
              </p>
            )}

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {/* Submit login form. */}
            <Button type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign in to Portal"}
            </Button>
          </form>

          {/* Citizen registration link. */}
          {role === "Citizen" && (
            <div className="mt-6 border-t border-gray-200 pt-5 text-center text-sm text-gray-500">
              New Kathmandu resident?{" "}
              <a href="/signup" className="cursor-pointer font-semibold text-green-800 hover:underline">
                Create a Citizen Account
              </a>
            </div>
          )}

          {/* Admin login link. */}
          <div className="mt-4 text-center text-sm">
            <a href="/admin-login" className="cursor-pointer font-medium text-green-800 hover:underline">
              Admin Login
            </a>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;
