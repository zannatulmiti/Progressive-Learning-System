// import { useState } from "react";
// import type { FormEvent } from "react";
// import type { Role } from "@/types";

// interface SignupFormProps {
//   role: Role;
// }

// interface SignupData {
//   role: Role;
//   fullName: string;
//   email: string;
//   password: string;
//   confirmPassword: string;
// }

// const SignupForm = ({ role }: SignupFormProps) => {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     if (formData.password !== formData.confirmPassword) {
//       alert("Passwords do not match!");
//       return;
//     }

//     const signupData: SignupData = {
//       role,
//       fullName: formData.fullName,
//       email: formData.email,
//       password: formData.password,
//       confirmPassword: formData.confirmPassword,
//     };

//     console.log("Signup Data:", signupData);

//     // Send signupData to your backend API
//   };

//   return (
//     <div className="mx-auto max-w-md rounded-xl border p-6 shadow-lg">
//       <h2 className="mb-2 text-2xl font-bold capitalize">{role} Signup</h2>

//       <form onSubmit={handleSubmit} className="space-y-4">
//         {/* Full Name */}
//         <div>
//           <label className="mb-1 block">Full Name</label>
//           <input
//             type="text"
//             name="fullName"
//             value={formData.fullName}
//             onChange={handleChange}
//             placeholder="Enter your full name"
//             className="w-full rounded-lg border p-3"
//             required
//           />
//         </div>

//         {/* Email */}
//         <div>
//           <label className="mb-1 block">Email</label>
//           <input
//             type="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             placeholder="Enter your email"
//             className="w-full rounded-lg border p-3"
//             required
//           />
//         </div>

//         {/* Password */}
//         <div>
//           <label className="mb-1 block">Password</label>
//           <input
//             type="password"
//             name="password"
//             value={formData.password}
//             onChange={handleChange}
//             placeholder="Enter your password"
//             className="w-full rounded-lg border p-3"
//             minLength={6}
//             required
//           />
//         </div>

//         {/* Confirm Password */}
//         <div>
//           <label className="mb-1 block">Confirm Password</label>
//           <input
//             type="password"
//             name="confirmPassword"
//             value={formData.confirmPassword}
//             onChange={handleChange}
//             placeholder="Confirm your password"
//             className="w-full rounded-lg border p-3"
//             minLength={6}
//             required
//           />
//         </div>

//         <button
//           type="submit"
//           className="w-full rounded-lg bg-purple-600 p-3 font-semibold text-white hover:bg-purple-700"
//         >
//           Signup as {role}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default SignupForm;


import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import type { Role } from "@/types";
import { useAuth } from "@/context/AuthContext";

interface SignupFormProps {
  role: Role;
}

const SignupForm = ({ role }: SignupFormProps) => {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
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

    // Check password confirmation
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    // Register the user
    const success = signup({
      fullName: formData.fullName.trim(),
      email: formData.email.trim().toLowerCase(),
      password: formData.password,
      role,
    });

    if (!success) {
      setError("An account with this email already exists!");
      return;
    }

    // Signup automatically logs in the user through AuthContext
    if (role === "student") {
      navigate("/my-learning", { replace: true });
    } else {
      navigate("/dashboard", { replace: true });
    }
  };

  return (
    <div className="mx-auto mt-12 max-w-md rounded-xl border bg-white p-6 shadow-lg">
      <h2 className="mb-2 text-2xl font-bold capitalize">{role} Signup</h2>

      <p className="mb-6 text-sm text-gray-500">
        Create your Edu-Path account.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div>
          <label className="mb-1 block font-medium">Full Name</label>

          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            className="w-full rounded-lg border p-3 outline-none focus:border-purple-600"
            required
          />
        </div>

        {/* Email */}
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

        {/* Password */}
        <div>
          <label className="mb-1 block font-medium">Password</label>

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            className="w-full rounded-lg border p-3 outline-none focus:border-purple-600"
            minLength={6}
            required
          />
        </div>

        {/* Confirm Password */}
        <div>
          <label className="mb-1 block font-medium">Confirm Password</label>

          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password"
            className="w-full rounded-lg border p-3 outline-none focus:border-purple-600"
            minLength={6}
            required
          />
        </div>

        {/* Error Message */}
        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-lg bg-purple-600 p-3 font-semibold text-white transition hover:bg-purple-700"
        >
          Signup as {role}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-purple-600 hover:underline"
        >
          Login
        </Link>
      </p>
    </div>
  );
};

export default SignupForm;
