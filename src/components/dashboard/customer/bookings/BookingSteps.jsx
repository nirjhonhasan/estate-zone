import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

// Small progress line: Requested -> Approved -> Paid (same for visit, buy and rent)
export default function BookingSteps({ status }) {
  const steps = ["Requested", "Approved", "Paid"];
  const reached = { pending: 1, approved: 2, paid: 3 }[status] ?? 1;
  const failed = status === "rejected" || status === "cancelled";

  return (
    <ol className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
      {steps.map((step, i) => {
        const done = !failed && i < reached;
        return (
          <li key={step} className="flex items-center gap-2">
            {i > 0 && (
              <span className={cn("h-px w-6 sm:w-10", done ? "bg-primary" : "bg-border")} />
            )}
            <span
              className={cn(
                "flex items-center gap-1.5 text-[11px]",
                done ? "text-foreground" : "text-muted-foreground",
              )}
            >
              <span
                className={cn(
                  "flex size-4 items-center justify-center rounded-full border",
                  done ? "border-primary bg-primary text-black" : "border-border",
                )}
              >
                {done && <Check className="size-2.5" strokeWidth={3} />}
              </span>
              {step}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
