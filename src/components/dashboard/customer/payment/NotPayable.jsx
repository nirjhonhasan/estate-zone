import Link from "next/link";
import { Hourglass, XCircle } from "lucide-react";

// Shown when the request is still waiting, or was rejected / cancelled
export default function NotPayable({ status }) {
  const waiting = status === "pending";
  const Icon = waiting ? Hourglass : XCircle;

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-border bg-card/60 p-8 text-center animate-in fade-in zoom-in-95">
      <span className="mx-auto flex size-14 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
        <Icon className="size-6" />
      </span>
      <h1 className="mt-4 text-lg font-medium">
        {waiting ? "Waiting for approval" : "This request can't be paid"}
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {waiting
          ? "Our team is checking your request. The Pay now button appears as soon as it is approved."
          : `This request was ${status}. You can send a new request from the property page.`}
      </p>
      <Link
        href="/dashboard/bookings"
        className="mt-6 inline-flex h-10 items-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground"
      >
        Back to my bookings
      </Link>
    </div>
  );
}
