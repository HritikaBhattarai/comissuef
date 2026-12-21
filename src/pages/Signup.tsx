import { useState } from "react";
import Button from "../components/Button";
import Input from "../components/Input";

const Signup = () => {
  // Store the registration form values.
  const [name, setName] = useState(""); //to store fullname
  const [email, setEmail] = useState(""); //to store email address
  const [password, setPassword] = useState(""); //to store password

  // Store messages and loading state.
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Send registration details to the Rails backend.
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch( //fetch() sends a request to Rails
        "http://127.0.0.1:3000/api/v1/register",
         {
        method: "POST", //sends new information
        headers: { "Content-Type": "application/json" }, // headers help to tell rails that the data is JSON
        body: JSON.stringify({ name, email, password }), //stringify convert js data into JSON and inside body it has the registration details
      });

      const data = await response.json();//converts json response from rails into a js object

      // Display validation errors if registration fails.
      if (!response.ok) {
        setError(data.errors?.join(", ") || "Registration failed.");
        return;
      }

      // Display success and redirect to login.
      setMessage("Registration successful! Redirecting you to login...");

      window.setTimeout(() => {
        window.location.href = "/";
      }, 2000);

    } catch {
      setError("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F6FAF7] px-4 py-10">
      <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-green-900">
          Create Your Citizen Account
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Register to report and track community issues.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          {/* Full name input. */}
          <Input
            label="Full Name"
            name="name"
            placeholder="Enter your full name"
            value={name}
            onChange={setName}
            required
          />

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
          <Input
            label="Password"
            type="password"
            name="password"
            placeholder="Create a password"
            value={password}
            onChange={setPassword}
            required
          />

          {/* Display success or error messages. */}
          {message && (
            <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
              {message}
            </p>
          )}

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          {/* Submit registration form. */}
          <Button type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Create Account"}
          </Button>
        </form>

        {/* Link back to login. */}
        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <a href="/" className="cursor-pointer font-semibold text-green-800 hover:underline">
            Sign in
          </a>
        </p>
      </div>
    </div>
  );
};

export default Signup;
