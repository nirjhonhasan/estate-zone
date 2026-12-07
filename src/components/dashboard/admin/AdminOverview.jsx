import {
  Building2,
  CalendarClock,
  CreditCard,
  Mail,
  ShieldCheck,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import { formatPrice, shortPrice } from "@/lib/format";
import PageHeader from "../PageHeader";
import StatCard from "../StatCard";
import RecentUsersTable from "./RecentUsersTable";
import PendingRequests from "./PendingRequests";
import { getAdminStats } from "./getAdminStats";

// Dashboard home for admins: real numbers from the database
export default async function AdminOverview({ user }) {
  const stats = await getAdminStats();

  return (
    <>
      <PageHeader
        eyebrow="Admin panel"
        title={`Welcome back, ${user.name.split(" ")[0]}`}
        subtitle="Here is what's happening on Estate Zone."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Users}
          label="Total users"
          value={stats.totalUsers}
          note={`${stats.customers} customers`}
          className="delay-75"
        />
        <StatCard
          icon={ShieldCheck}
          label="Admins"
          value={stats.admins}
          note="People with full access"
          className="delay-150"
        />
        <StatCard
          icon={UserPlus}
          label="New this week"
          value={stats.newThisWeek}
          note="Joined in the last 7 days"
          className="delay-200"
        />
        <StatCard
          icon={Building2}
          label="Properties"
          value={stats.properties}
          note="Listed on the website"
          className="delay-300"
        />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={CalendarClock}
          label="Pending requests"
          value={stats.bookings.pending}
          note="Waiting for your answer"
          className="delay-75"
        />
        <StatCard
          icon={CreditCard}
          label="Awaiting payment"
          value={stats.bookings.approved}
          note="Approved, not paid yet"
          className="delay-150"
        />
        <StatCard
          icon={Wallet}
          label="Revenue"
          value={shortPrice(stats.revenue)}
          note={`${formatPrice(stats.revenue)} · ${stats.bookings.paid} paid`}
          className="delay-200"
        />
        <StatCard
          icon={Mail}
          label="New messages"
          value={stats.newMessages}
          note={`${stats.subscribers} newsletter subscribers`}
          className="delay-300"
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0">
          <RecentUsersTable users={stats.recentUsers} />
        </div>
        <PendingRequests items={stats.pendingList} total={stats.bookings.pending} />
      </div>
    </>
  );
}
