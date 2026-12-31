import { NavLink } from "react-router-dom";
import {
  House,
  BookOpen,
  ClipboardList,
  CalendarDays,
  MessageCircle,
  Users,
} from "lucide-react";

const navItems = [
  { name: "Home", path: "/", icon: House },
  { name: "Courses", path: "/courses", icon: BookOpen },
  { name: "Exam", path: "/exam", icon: ClipboardList },
  { name: "Schedule", path: "/schedule", icon: CalendarDays },
  { name: "Chat", path: "/chat", icon: MessageCircle },
  { name: "Friends", path: "/friends", icon: Users },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-5 top-5 bottom-5 z-50 flex w-60 flex-col rounded-[30px] bg-gradient-to-b from-[#9860E8] to-[#6938C0] p-4 text-white">
      {/* Logo */}
      <div className="mb-8 flex h-36 items-center justify-center rounded-2xl bg-[#713BBF]">
        <img src="/tab_icon_1.png" alt="Logo" className="h-24 w-24 object-contain" />
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1">
        {navItems.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={name}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-4 rounded-xl px-4 py-3 text-sm transition-all duration-200 ${
                isActive
                  ? "bg-white/15 font-semibold text-white"
                  : "text-white/50 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            <Icon size={18} strokeWidth={2} />
            <span>{name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Exam Countdown */}
      <div className="mt-auto rounded-2xl bg-white p-4 text-center text-gray-800">
        <p className="text-sm font-semibold">Exam Starts In</p>

        <div className="my-4 grid grid-cols-3 gap-2">
          {[
            { value: "22", label: "Days" },
            { value: "08", label: "Hours" },
            { value: "53", label: "Minutes" },
          ].map((item) => (
            <div key={item.label}>
              <div className="rounded-md bg-[#8148D2] py-1 text-sm font-bold text-white">
                {item.value}
              </div>
              <span className="text-[10px] text-gray-500">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
