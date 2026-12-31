import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { Role } from "@/types";

export interface User {
  id: number;
  fullName: string;
  email: string;
  password: string;
  role: Role;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  signup: (userData: Omit<User, "id">) => boolean;
  login: (email: string, password: string, role: Role) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const savedUser = localStorage.getItem("currentUser");
      return savedUser ? (JSON.parse(savedUser) as User) : null;
    } catch {
      localStorage.removeItem("currentUser");
      return null;
    }
  });

  // Persist the logged-in user
  useEffect(() => {
    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
    } else {
      localStorage.removeItem("currentUser");
    }
  }, [user]);

  // Create a new account
  const signup = (userData: Omit<User, "id">): boolean => {
    const savedUsers = JSON.parse(
      localStorage.getItem("users") || "[]",
    ) as User[];

    const normalizedEmail = userData.email.trim().toLowerCase();

    const existingUser = savedUsers.find(
      (savedUser) => savedUser.email.trim().toLowerCase() === normalizedEmail,
    );

    if (existingUser) return false;

    const newUser: User = {
      id: Date.now(),
      ...userData,
      email: normalizedEmail,
    };

    localStorage.setItem("users", JSON.stringify([...savedUsers, newUser]));

    setUser(newUser);
    return true;
  };

  // Login an existing account
  const login = (email: string, password: string, role: Role): boolean => {
    const savedUsers = JSON.parse(
      localStorage.getItem("users") || "[]",
    ) as User[];

    const normalizedEmail = email.trim().toLowerCase();

    const foundUser = savedUsers.find(
      (savedUser) =>
        savedUser.email.trim().toLowerCase() === normalizedEmail &&
        savedUser.password === password &&
        savedUser.role === role,
    );

    if (!foundUser) return false;

    // This updates the Navbar immediately
    setUser(foundUser);

    return true;
  };

  // Logout
  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        signup,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom authentication hook
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
