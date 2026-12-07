"use client";

import NavGroup from "./NavGroup";
import { accountItems, getNavItems } from "./navItems";

// Sidebar links for a role + the account links
export default function RoleNav({ role }) {
  return (
    <>
      <NavGroup title={role === "admin" ? "Admin panel" : "My space"} items={getNavItems(role)} />
      <NavGroup title="Account" items={accountItems} />
    </>
  );
}
