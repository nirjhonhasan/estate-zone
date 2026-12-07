import { requireAdmin } from "@/lib/session";
import { getAllUsers } from "@/lib/admin";
import PageHeader from "../../PageHeader";
import UsersTable from "./UsersTable";

// Admin only: everyone who has an account
export default async function UsersContent() {
  const admin = await requireAdmin();
  const users = await getAllUsers();

  return (
    <>
      <PageHeader
        eyebrow="Admin panel"
        title="Users"
        subtitle="See every account and decide who is an admin."
      />
      <UsersTable users={users} currentUserId={admin.id} />
    </>
  );
}
