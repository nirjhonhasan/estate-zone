import {
  Building2,
  CalendarCheck,
  Heart,
  House,
  LayoutDashboard,
  MessageSquare,
  ReceiptText,
  Settings,
  User,
  Users,
} from "lucide-react";

// Sidebar links for each role.
// `soon: true` = the page is not built yet (shows a "Soon" badge).
export const navItems = {
  admin: [
    { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { label: "Users", href: "/dashboard/users", icon: Users },
    { label: "Properties", href: "/dashboard/properties", icon: Building2 },
    { label: "Bookings", href: "/dashboard/bookings", icon: CalendarCheck },
    { label: "Transactions", href: "/dashboard/transactions", icon: ReceiptText },
    { label: "Messages", href: "/dashboard/messages", icon: MessageSquare },
    { label: "Settings", href: "/dashboard/settings", icon: Settings, soon: true },
  ],
  customer: [
    { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { label: "My Bookings", href: "/dashboard/bookings", icon: CalendarCheck },
    { label: "Saved Homes", href: "/dashboard/saved", icon: Heart, soon: true },
    { label: "Messages", href: "/dashboard/inbox", icon: MessageSquare, soon: true },
  ],
};

// Links every role has
export const accountItems = [
  { label: "Profile", href: "/dashboard/profile", icon: User },
  { label: "Back to website", href: "/", icon: House },
];

// Pick the links for a role (unknown roles get the customer links)
export function getNavItems(role) {
  return navItems[role] || navItems.customer;
}
