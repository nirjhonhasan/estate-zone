"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

// One titled list of sidebar links. The current page is highlighted.
export default function NavGroup({ title, items }) {
  const pathname = usePathname();

  return (
    <SidebarGroup>
      <SidebarGroupLabel className="text-[10px] uppercase tracking-[0.25em]">
        {title}
      </SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.href}>
              {item.soon ? (
                // Not built yet: show it, but disabled
                <SidebarMenuButton aria-disabled tooltip={item.label}>
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              ) : (
                <SidebarMenuButton
                  isActive={
                    pathname === item.href ||
                    (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`))
                  }
                  tooltip={item.label}
                  render={<Link href={item.href} />}
                  className="data-active:bg-primary/15 data-active:text-primary"
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              )}
              {item.soon && (
                <SidebarMenuBadge className="rounded-full bg-white/5 px-2 text-[9px] uppercase tracking-wider text-muted-foreground">
                  Soon
                </SidebarMenuBadge>
              )}
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
