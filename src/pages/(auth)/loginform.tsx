import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";
import { useNavigate, Link } from "react-router-dom";

import type { Role } from "@/types";
import { useAuth } from "@/context/AuthContext";

interface LoginFormProps {
  role: Role;
}

const LoginForm = ({ role }: LoginFormProps) => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    // Call login function from AuthContext
    const success = login(formData.email.trim(), formData.password, role);

    if (!success) {
      setError("Invalid email, password, or user role!");
      return;
    }

    // Navigate based on user role
    if (role === "student") {
      navigate("/my-learning", { replace: true });
    } else {
      navigate("/dashboard", { replace: true });
    }
  };

  return (
    <div className="mx-auto mt-12 max-w-md rounded-xl border bg-white p-6 shadow-lg">
      <h2 className="mb-2 text-2xl font-bold capitalize">{role} Login</h2>

      <p className="mb-6 text-sm text-gray-500">
        Login to your Edu-Path account.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block font-medium">Email</label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className="w-full rounded-lg border p-3 outline-none focus:border-purple-600"
            required
          />
        </div>

        <div>
          <label className="mb-1 block font-medium">Password</label>

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            className="w-full rounded-lg border p-3 outline-none focus:border-purple-600"
            required
          />
        </div>

        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-lg bg-purple-600 p-3 font-semibold text-white transition hover:bg-purple-700"
        >
          Login as {role}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-gray-600">
        Don't have an account?{" "}
        <Link
          to="/signup"
          className="font-semibold text-purple-600 hover:underline"
        >
          Sign Up
        </Link>
      </p>
    </div>
  );
};

export default LoginForm;
