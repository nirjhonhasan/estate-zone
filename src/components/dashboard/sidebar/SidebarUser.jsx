import { requireUser } from "@/lib/session";
import SidebarUserCard from "./SidebarUserCard";

// Server: get the user for the box at the bottom of the sidebar
export default async function SidebarUser() {
  const user = await requireUser();
  return <SidebarUserCard user={user} />;
}
