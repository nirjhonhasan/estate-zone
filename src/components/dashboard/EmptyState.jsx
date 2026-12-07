import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

// Friendly message when there is nothing to show yet
export default function EmptyState({ icon: Icon, title, text, actionText, actionHref }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border px-6 py-12 text-center">
      <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <Icon className="size-6" />
      </div>
      <p className="font-medium">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">{text}</p>
      {actionHref && (
        <Link href={actionHref} className={buttonVariants({ className: "mt-5" })}>
          {actionText}
        </Link>
      )}
    </div>
  );
}
