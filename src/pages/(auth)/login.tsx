import { Link, Navigate, useParams } from "react-router-dom";

import LoginForm from "./loginform";
import type { Role } from "@/types";
import { useAuth } from "@/context/AuthContext";

const roles: Role[] = ["student", "instructor", "admin"];

const Login = () => {
  const { role } = useParams<{ role: string }>();
  const { isAuthenticated, user } = useAuth();

  // Already logged in
  if (isAuthenticated && user) {
    return (
      <Navigate
        to={user.role === "student" ? "/my-learning" : "/dashboard"}
        replace
      />
    );
  }

  // Invalid role in URL
  if (role && !roles.includes(role as Role)) {
    return <Navigate to="/login" replace />;
  }

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-gray-50 px-4 py-10">
      {role ? (
        <LoginForm role={role as Role} />
      ) : (
        <div className="w-full max-w-2xl rounded-2xl bg-white p-8 shadow-lg">
          <h1 className="mb-2 text-center text-3xl font-bold">Welcome Back</h1>

          <p className="mb-8 text-center text-gray-500">
            Select your account type to continue.
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            {roles.map((item) => (
              <Link
                key={item}
                to={`/login/${item}`}
                className="rounded-xl border p-6 text-center capitalize transition hover:border-purple-500 hover:bg-purple-50"
              >
                <h2 className="text-lg font-semibold">{item}</h2>
                <p className="mt-2 text-sm text-gray-500">Login as {item}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Login;
