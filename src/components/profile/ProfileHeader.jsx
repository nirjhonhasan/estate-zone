import UserAvatar from "@/components/user/UserAvatar";
import RoleBadge from "@/components/user/RoleBadge";

// Big avatar, name, email and role
export default function ProfileHeader({ user }) {
  return (
    <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-end md:text-left animate-in fade-in slide-in-from-bottom-6 duration-700">
      <UserAvatar
        user={user}
        textClassName="text-4xl"
        className="size-32 rounded-3xl shadow-2xl shadow-black/60 ring-4 ring-background after:rounded-3xl *:rounded-3xl"
      />
      <div className="pb-2">
        <RoleBadge role={user.role} />
        <h1 className="mt-3 text-3xl font-light text-white md:text-4xl">{user.name}</h1>
        <p className="mt-1 text-white/50">{user.email}</p>
      </div>
    </div>
  );
}
