import { requireUser } from "@/lib/session";
import RoleNav from "./RoleNav";

// Server: find the user's role, then show the right links
export default async function SidebarNav() {
  const user = await requireUser();
  return <RoleNav role={user.role} />;
}
