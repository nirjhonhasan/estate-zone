import { Check } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// What each role can do. Edit these lists anytime.
const roleInfo = {
  admin: {
    title: "Admin access",
    description: "You have full control of Estate Zone.",
    items: [
      "Manage users and change their roles",
      "Approve, edit and remove property listings",
      "See all bookings and messages",
      "Change website settings",
    ],
  },
  customer: {
    title: "What you can do",
    description: "Your customer account includes:",
    items: [
      "Save homes you love",
      "Book a visit with an agent",
      "Message agents about a property",
      "Get alerts for new listings",
    ],
  },
};

// A card that changes with the user's role
export default function RoleSection({ role }) {
  const info = roleInfo[role] || roleInfo.customer;

  return (
    <Card className="mt-6 border-border bg-card/60 animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both delay-500">
      <CardHeader>
        <CardTitle>{info.title}</CardTitle>
        <CardDescription>{info.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="grid gap-3 sm:grid-cols-2">
          {info.items.map((item) => (
            <li key={item} className="flex items-center gap-3 text-sm">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                <Check className="size-3.5" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
