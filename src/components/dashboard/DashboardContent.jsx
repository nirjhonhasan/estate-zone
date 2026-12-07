import { connection } from "next/server";
import { requireUser } from "@/lib/session";
import AdminOverview from "./admin/AdminOverview";
import CustomerOverview from "./customer/CustomerOverview";

// Picks the dashboard for the user's role
export default async function DashboardContent() {
  await connection();
  const user = await requireUser();

  if (user.role === "admin") return <AdminOverview user={user} />;
  return <CustomerOverview user={user} />;
}
