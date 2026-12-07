import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

// Get "JD" from "John Doe"
function getInitials(name = "") {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// Rounded-square profile picture. Shows initials when there is no photo.
// textClassName: size of the initials, e.g. "text-3xl"
export default function UserAvatar({ user, className, textClassName }) {
  return (
    <Avatar className={cn("size-9 rounded-xl after:rounded-xl after:border-white/20", className)}>
      {user.image && (
        <AvatarImage
          src={user.image}
          alt={user.name}
          referrerPolicy="no-referrer"
          className="rounded-xl"
        />
      )}
      <AvatarFallback
        className={cn(
          "rounded-xl bg-gradient-to-br from-amber-300 to-amber-600 font-semibold text-black",
          textClassName,
        )}
      >
        {getInitials(user.name)}
      </AvatarFallback>
    </Avatar>
  );
}
