import { ArrowRight, Check } from "lucide-react";

interface RoleCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  selected: boolean;
  onClick: () => void;
}

const RoleCard = ({
  title,
  description,
  icon,
  selected,
  onClick,
}: RoleCardProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative w-full rounded-2xl border-2 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
        selected
          ? "border-blue-600 bg-blue-50 shadow-md"
          : "border-gray-200 bg-white hover:border-blue-300"
      }`}
    >
      {/* Selected Indicator */}
      <div
        className={`absolute right-5 top-5 flex h-6 w-6 items-center justify-center rounded-full border transition ${
          selected
            ? "border-blue-600 bg-blue-600 text-white"
            : "border-gray-300 text-transparent"
        }`}
      >
        <Check size={15} />
      </div>

      {/* Icon */}
      <div
        className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl transition ${
          selected
            ? "bg-blue-600 text-white"
            : "bg-blue-50 text-blue-600 group-hover:bg-blue-100"
        }`}
      >
        {icon}
      </div>

      {/* Content */}
      <h3 className="mb-2 text-xl font-bold text-gray-900">{title}</h3>

      <p className="mb-5 text-sm leading-6 text-gray-500">{description}</p>

      {/* Footer */}
      <div
        className={`flex items-center gap-2 text-sm font-semibold ${
          selected ? "text-blue-700" : "text-gray-500"
        }`}
      >
        {selected ? "Selected" : "Select this role"}
        <ArrowRight
          size={17}
          className="transition-transform group-hover:translate-x-1"
        />
      </div>
    </button>
  );
};

export default RoleCard;
