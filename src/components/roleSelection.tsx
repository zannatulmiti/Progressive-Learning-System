import { useState } from "react";
import { GraduationCap, BookOpen } from "lucide-react";
import RoleCard from "./roleCard";

import type { Role } from "@/types";

interface RoleSelectionProps {
  onRoleSelect: (role: Role) => void;
}

const RoleSelection = ({ onRoleSelect }: RoleSelectionProps) => {
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);

  const handleContinue = () => {
    if (!selectedRole) return;

    onRoleSelect(selectedRole);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-3xl">
        <div className="mb-10 text-center">
          <h1 className="mb-3 text-3xl font-bold text-gray-900">
            Choose Your Role
          </h1>

          <p className="text-gray-500">
            Select how you want to use our learning platform.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <RoleCard
            title="Student"
            description="Explore courses, learn new skills, complete assignments, and track your learning progress."
            icon={<GraduationCap size={30} />}
            selected={selectedRole === "student"}
            onClick={() => setSelectedRole("student")}
          />

          <RoleCard
            title="Instructor"
            description="Create courses, share your knowledge, manage students, and track course performance."
            icon={<BookOpen size={30} />}
            selected={selectedRole === "instructor"}
            onClick={() => setSelectedRole("instructor")}
          />

          <RoleCard
            title="Admin"
            description="Manage users, oversee courses, monitor platform activities, and ensure a smooth learning experience for everyone."
            icon={<BookOpen size={30} />}
            selected={selectedRole === "admin"}
            onClick={() => setSelectedRole("admin")}
          />
        </div>

        <button
          type="button"
          disabled={!selectedRole}
          onClick={handleContinue}
          className="mt-8 w-full rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default RoleSelection;
