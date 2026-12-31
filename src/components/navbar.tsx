import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";

import {
  Menu,
  X,
  Bell,
  UserCircle,
  ChevronDown,
  LogOut,
  Settings,
} from "lucide-react";

import { useAuth } from "@/context/AuthContext";
import type { Role } from "@/types";

const publicLinks = [
  { name: "Home", path: "/" },
  { name: "Courses", path: "/courses" },
  { name: "Categories", path: "/categories" },
  { name: "About Us", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const roleLinks: Record<Role, { name: string; path: string }[]> = {
  student: [
    { name: "Home", path: "/" },
    { name: "My Learning", path: "/my-learning" },
    { name: "Explore Courses", path: "/courses" },
    { name: "Assignments", path: "/assignments" },
    { name: "Exams", path: "/exams" },
  ],

  instructor: [
    { name: "Dashboard", path: "/dashboard" },
    { name: "My Courses", path: "/my-courses" },
    { name: "Create Course", path: "/create-course" },
    { name: "Students", path: "/students" },
    { name: "Assignments", path: "/assignments" },
    { name: "Analytics", path: "/analytics" },
  ],

  admin: [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Users", path: "/users" },
    { name: "Courses", path: "/manage-courses" },
    { name: "Categories", path: "/manage-categories" },
    { name: "Instructors", path: "/instructors" },
    { name: "Reports", path: "/reports" },
    { name: "Settings", path: "/settings" },
  ],
};

const navClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium transition-colors ${
    isActive ? "text-blue-600" : "text-gray-600 hover:text-blue-600"
  }`;

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  // Navbar changes automatically when user changes
  const navLinks = isAuthenticated && user ? roleLinks[user.role] : publicLinks;

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
            <img
              src="/tab_icon_1.png"
              alt="Edu-Path logo"
              className="h-full w-full rounded-xl object-cover"
            />
          </div>

          <span className="text-xl font-bold tracking-tight text-gray-900">
            Edu-Path
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={navClass}
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop Right Side */}
        <div className="hidden items-center gap-3 lg:flex">
          {!isAuthenticated || !user ? (
            <>
              <Link
                to="/login"
                className="rounded-lg px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/notifications"
                className="relative rounded-full p-2 text-gray-600 transition hover:bg-gray-100"
                aria-label="Notifications"
              >
                <Bell size={21} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
              </Link>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileOpen((prev) => !prev)}
                  className="flex items-center gap-2 rounded-lg p-2 transition hover:bg-gray-100"
                  aria-expanded={profileOpen}
                >
                  <UserCircle size={32} className="text-gray-500" />

                  <span className="max-w-28 truncate text-sm font-semibold text-gray-800">
                    {user.fullName}
                  </span>

                  <ChevronDown size={16} />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-xl border border-gray-200 bg-white p-2 shadow-lg">
                    <div className="border-b border-gray-100 px-3 py-2">
                      <p className="truncate text-sm font-semibold text-gray-800">
                        {user.fullName}
                      </p>
                      <p className="truncate text-xs text-gray-500">
                        {user.email}
                      </p>
                    </div>

                    <Link
                      to="/profile"
                      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <UserCircle size={17} />
                      My Profile
                    </Link>

                    <Link
                      to="/settings"
                      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <Settings size={17} />
                      Settings
                    </Link>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut size={17} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-4 shadow-lg lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-700 hover:bg-gray-100"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          <div className="mt-4 border-t border-gray-200 pt-4">
            {!isAuthenticated || !user ? (
              <div className="flex gap-3">
                <Link
                  to="/login"
                  className="flex-1 rounded-lg border border-gray-300 py-2.5 text-center text-sm font-semibold text-gray-700"
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  className="flex-1 rounded-lg bg-blue-600 py-2.5 text-center text-sm font-semibold text-white"
                >
                  Sign Up
                </Link>
              </div>
            ) : (
              <>
                <div className="mb-3 flex items-center gap-3 px-3">
                  <UserCircle size={36} className="shrink-0 text-gray-500" />

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-gray-800">
                      {user.fullName}
                    </p>
                    <p className="truncate text-xs text-gray-500">
                      {user.email}
                    </p>
                  </div>
                </div>

                <Link
                  to="/profile"
                  className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <UserCircle size={18} />
                  My Profile
                </Link>

                <Link
                  to="/notifications"
                  className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <Bell size={18} />
                  Notifications
                </Link>

                <Link
                  to="/settings"
                  className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <Settings size={18} />
                  Settings
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm text-red-600 hover:bg-red-50"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
