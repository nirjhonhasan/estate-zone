"use client";

import Link from "next/link";
import { Building2 } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

// The sidebar frame: logo on top, links in the middle, user at the bottom.
// The links (children) and the user (footer) are loaded on the server by role.
export default function AppSidebar({ children, footer }) {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-16 justify-center border-b border-sidebar-border">
        <Link href="/" className="flex items-center gap-2 px-2">
          <Building2 className="size-5 shrink-0 text-primary" />
          <span className="text-sm font-semibold tracking-[0.25em] group-data-[collapsible=icon]:hidden">
            ESTATE<span className="text-primary">ZONE</span>
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent>{children}</SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">{footer}</SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
