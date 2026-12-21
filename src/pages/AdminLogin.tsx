
import { useState } from "react";
import Button from "../components/Button";
import Input from "../components/Input";

// Structure of the response returned by Rails.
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

const AdminLogin = () => {
  // Store form values.
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Store messages and loading state.
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle admin login.
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      // Send login details to the Rails API.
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

      // Only admin accounts can access this portal.
      if (data.user.role !== "admin") {
        setError("Access denied. This account is not an administrator.");
        return;
      }

      // Store the authentication details.
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // Display success before redirecting.
      setSuccess("Admin login successful! Redirecting to dashboard...");

      window.setTimeout(() => {
        window.location.href = "/admin/dashboard";
      }, 1500);

    } catch {
      setError("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6FAF7]">

      {/* Header. */}
      <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6 md:px-12">
        <div>
          <h1 className="text-xl font-bold text-green-900">ComIssue</h1>
          <p className="text-xs text-gray-500">
            Kathmandu Metropolitan City
          </p>
        </div>

        <a
          href="/"
          className="cursor-pointer text-sm font-medium text-green-800 hover:underline"
        >
          Back to Home
        </a>
      </header>

      {/* Admin login form. */}
      <main className="flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

          <h2 className="text-2xl font-bold text-gray-900">
            Admin Login
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Sign in to access the ComIssue administration portal.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">

            {/* Admin email. */}
            <Input
              label="Admin Email Address"
              type="email"
              name="email"
              placeholder="Enter your admin email"
              value={email}
              onChange={setEmail}
              required
            />

            {/* Admin password. */}
            <Input
              label="Password"
              type="password"
              name="password"
              placeholder="Enter your password"
              value={password}
              onChange={setPassword}
              required
            />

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

            {/* Submit admin login form. */}
            <Button type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign in as Admin"}
            </Button>

          </form>

          <div className="mt-6 border-t border-gray-200 pt-5 text-center text-sm">
            <a
              href="/"
              className="cursor-pointer font-semibold text-green-800 hover:underline"
            >
              Return to Main Login
            </a>
          </div>

        </div>
      </main>
    </div>
  );
};

export default AdminLogin;
