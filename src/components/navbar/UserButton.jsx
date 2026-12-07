import { ChevronDown } from "lucide-react";
import UserAvatar from "@/components/user/UserAvatar";

// The look of the button in the navbar: [avatar | name + role | arrow]
// (Used inside UserMenu's trigger)
export default function UserButton({ user }) {
  return (
    <>
      {/* Avatar with a gold ring and a green "online" dot */}
      <span className="relative">
        <UserAvatar
          user={user}
          className="size-9 ring-2 ring-amber-400/70 ring-offset-2 ring-offset-black"
          textClassName="text-xs"
        />
        <span className="absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full bg-emerald-400 ring-2 ring-black" />
      </span>

      {/* Name and role (hidden only on medium screens, where the navbar is tight) */}
      <span className="flex min-w-0 flex-col items-start text-left leading-tight md:hidden lg:flex">
        <span className="max-w-24 truncate text-sm font-medium text-white sm:max-w-32">
          {user.name}
        </span>
        <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400/90">
          {user.role || "customer"}
        </span>
      </span>

      {/* Arrow that flips when the menu is open */}
      <span className="flex size-6 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-white/15">
        <ChevronDown className="size-3.5 text-white/70 transition-transform duration-300 group-data-popup-open:rotate-180" />
      </span>
    </>
  );
}
