import { CalendarCheck, HandCoins, KeyRound } from "lucide-react";

// "Visit" / "Buy" / "Rent" with an icon
const types = {
  visit: { label: "Visit", icon: CalendarCheck },
  buy: { label: "Buy", icon: HandCoins },
  rent: { label: "Rent", icon: KeyRound },
};

export default function TypeBadge({ type }) {
  const { label, icon: Icon } = types[type] || types.visit;
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-foreground">
      <Icon className="size-3.5 text-primary" />
      {label}
    </span>
  );
}
