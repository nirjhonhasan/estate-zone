"use client";

import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/85",
  outline: "border border-border text-foreground hover:border-primary/50 hover:text-primary",
  danger: "border border-red-400/30 text-red-300 hover:bg-red-400/10",
  success: "border border-emerald-400/30 text-emerald-300 hover:bg-emerald-400/10",
};

// A small button that runs a server action.
//   action  = () => someServerAction(...)   (must return { ok, error })
//   confirm = "Delete this?"  -> asks "Yes / No" first
export default function ActionButton({
  action,
  confirm,
  variant = "outline",
  icon: Icon,
  children,
  className,
}) {
  const [isPending, startTransition] = useTransition();
  const [asking, setAsking] = useState(false);
  const [error, setError] = useState("");

  function run() {
    setAsking(false);
    setError("");
    startTransition(async () => {
      const result = await action();
      if (result && !result.ok) setError(result.error || "Something went wrong.");
    });
  }

  const base =
    "inline-flex h-8 items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors disabled:opacity-60";

  if (asking) {
    return (
      <span className="inline-flex items-center gap-1.5 animate-in fade-in zoom-in-95 duration-200">
        <span className="text-xs text-muted-foreground">{confirm}</span>
        <button onClick={run} className={cn(base, variants.danger)}>
          Yes
        </button>
        <button onClick={() => setAsking(false)} className={cn(base, variants.outline)}>
          No
        </button>
      </span>
    );
  }

  return (
    <span className="inline-flex flex-col items-end gap-1">
      <button
        onClick={() => (confirm ? setAsking(true) : run())}
        disabled={isPending}
        className={cn(base, variants[variant], className)}
      >
        {isPending ? (
          <Loader2 className="size-3.5 animate-spin" />
        ) : (
          Icon && <Icon className="size-3.5" />
        )}
        {children}
      </button>
      {error && <span className="max-w-48 text-right text-[11px] text-red-300">{error}</span>}
    </span>
  );
}
