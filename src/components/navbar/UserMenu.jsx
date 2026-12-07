"use client";

import Link from "next/link";
import { LayoutDashboard, LogOut, User } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { signOut } from "@/lib/auth-client";
import { authChanged } from "@/lib/actions/authChanged";
import { clearClientToken } from "@/lib/token/clientToken";
import UserAvatar from "@/components/user/UserAvatar";
import RoleBadge from "@/components/user/RoleBadge";
import UserButton from "./UserButton";

// Menu links. Add more here.
const menuLinks = [
  { label: "Profile", href: "/dashboard/profile", icon: User },
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
];

const itemStyle =
  "cursor-pointer gap-3 rounded-lg px-3 py-2.5 text-white/80 focus:bg-white/10 focus:text-white";

export default function UserMenu({ user }) {
  const router = useRouter();

  async function handleSignOut() {
    await signOut();
    clearClientToken(); // forget the API token too
    await authChanged(); // forget pages remembered while signed in
    router.push("/");
  }

  return (
    <DropdownMenu>
      {/* The button in the navbar */}
      <DropdownMenuTrigger className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 py-1.5 pr-2 pl-1.5 text-white outline-none backdrop-blur-md transition-all duration-300 hover:border-amber-400/40 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-amber-400/50 data-popup-open:border-amber-400/50 data-popup-open:bg-white/10">
        <UserButton user={user} />
      </DropdownMenuTrigger>

      {/* The popup */}
      <DropdownMenuContent
        align="end"
        sideOffset={12}
        className="w-72 rounded-2xl border border-white/10 bg-neutral-950/95 p-2 text-white shadow-2xl shadow-black/60 ring-0 backdrop-blur-xl"
      >
        {/* Top: big avatar, name, email, role */}
        <div className="flex items-center gap-3 rounded-xl bg-gradient-to-br from-amber-400/15 to-transparent p-3">
          <UserAvatar user={user} className="size-12" textClassName="text-base" />
          <div className="min-w-0">
            <p className="truncate font-medium">{user.name}</p>
            <p className="truncate text-xs text-white/50">{user.email}</p>
            <RoleBadge role={user.role} className="mt-1.5" />
          </div>
        </div>

        <DropdownMenuSeparator className="my-2 bg-white/10" />

        <DropdownMenuGroup>
          {menuLinks.map((link) => (
            <DropdownMenuItem
              key={link.href}
              className={itemStyle}
              render={<Link href={link.href} />}
            >
              <link.icon className="size-4" />
              {link.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="my-2 bg-white/10" />

        <DropdownMenuItem
          onClick={handleSignOut}
          className={`${itemStyle} text-red-300 focus:bg-red-500/15 focus:text-red-200`}
        >
          <LogOut className="size-4" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
