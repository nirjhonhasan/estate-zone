import { Card, CardContent } from "@/components/ui/card";

// One number box: icon, label, big number, small note
export default function StatCard({ icon: Icon, label, value, note, className = "" }) {
  return (
    <Card
      className={`gap-0 border-border bg-card/60 py-0 transition-colors hover:border-primary/30 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both ${className}`}
    >
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</p>
          <div className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Icon className="size-4" />
          </div>
        </div>
        <p className="mt-4 text-3xl font-semibold">{value}</p>
        {note && <p className="mt-1 text-xs text-muted-foreground">{note}</p>}
      </CardContent>
    </Card>
  );
}
