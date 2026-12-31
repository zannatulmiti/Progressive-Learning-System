import { useNavigate } from "react-router-dom";
import RoleSelection from "@/components/roleSelection";

import type { Role } from "@/types";

const Signup = () => {
  const navigate = useNavigate();

  const handleRoleSelect = (role: Role) => {
    navigate(`/signup/${role}`);
  };

  return (
    <div>
      <RoleSelection onRoleSelect={handleRoleSelect} />
    </div>
  );
};

export default Signup;
