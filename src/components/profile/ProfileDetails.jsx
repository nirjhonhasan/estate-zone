import { BadgeCheck, CalendarDays, Mail, ShieldCheck } from "lucide-react";
import InfoCard from "./InfoCard";

// Grid of account details
export default function ProfileDetails({ user }) {
  const memberSince = new Date(user.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <InfoCard icon={Mail} label="Email" value={user.email} className="delay-100" />
      <InfoCard
        icon={ShieldCheck}
        label="Role"
        value={user.role}
        className="capitalize delay-150"
      />
      <InfoCard
        icon={CalendarDays}
        label="Member since"
        value={memberSince}
        className="delay-200"
      />
      <InfoCard
        icon={BadgeCheck}
        label="Email verified"
        value={user.emailVerified ? "Verified" : "Not verified"}
        className="delay-300"
      />
    </div>
  );
}
