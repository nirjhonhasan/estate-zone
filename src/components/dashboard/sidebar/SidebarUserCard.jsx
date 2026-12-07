import UserAvatar from "@/components/user/UserAvatar";

// Small user box at the bottom of the sidebar
export default function SidebarUserCard({ user }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-sidebar-border bg-white/[0.03] p-2 group-data-[collapsible=icon]:border-0 group-data-[collapsible=icon]:bg-transparent group-data-[collapsible=icon]:p-0">
      <UserAvatar
        user={user}
        className="size-9 shrink-0 group-data-[collapsible=icon]:size-8"
        textClassName="text-xs"
      />
      <div className="min-w-0 group-data-[collapsible=icon]:hidden">
        <p className="truncate text-sm font-medium">{user.name}</p>
        <p className="text-[10px] uppercase tracking-[0.2em] text-primary">
          {user.role || "customer"}
        </p>
      </div>
    </div>
  );
}
