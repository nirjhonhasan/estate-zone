"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, X } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate, formatPrice } from "@/lib/format";
import { BOOKING_STATUSES } from "@/lib/bookingOptions";
import { reviewBooking } from "@/lib/actions/adminBookings";
import ActionButton from "../../shared/ActionButton";
import StatusBadge from "../../shared/StatusBadge";
import TypeBadge from "../../shared/TypeBadge";
import SearchBox from "../../shared/SearchBox";
import FilterTabs from "../../shared/FilterTabs";
import TableCard from "../../shared/TableCard";

// Every request. Pending ones get Approve / Reject buttons.
export default function AdminBookingsTable({ bookings }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState(
    bookings.some((b) => b.status === "pending") ? "pending" : "all",
  );

  const text = search.toLowerCase();
  const shown = bookings.filter(
    (b) =>
      (status === "all" || b.status === status) &&
      [b.user?.name, b.user?.email, b.property?.title, b.phone].some((v) =>
        v?.toLowerCase().includes(text),
      ),
  );

  const tabs = [
    { label: "All", value: "all", count: bookings.length },
    ...BOOKING_STATUSES.map((s) => ({
      label: s,
      value: s,
      count: bookings.filter((b) => b.status === s).length,
    })),
  ];

  return (
    <TableCard
      toolbar={
        <>
          <FilterTabs tabs={tabs} value={status} onChange={setStatus} />
          <SearchBox
            value={search}
            onChange={setSearch}
            placeholder="Search customer, property, phone"
          />
        </>
      }
      empty={shown.length === 0 && "No requests here."}
    >
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Customer</TableHead>
            <TableHead>Property</TableHead>
            <TableHead>Request</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {shown.map((b) => (
            <TableRow key={b.id} className="align-top">
              <TableCell>
                <p className="font-medium">{b.user?.name}</p>
                <p className="text-xs text-muted-foreground">{b.user?.email}</p>
                <a href={`tel:${b.phone}`} className="text-xs text-primary hover:underline">
                  {b.phone}
                </a>
              </TableCell>
              <TableCell className="max-w-56">
                <Link
                  href={`/properties/${b.property?.id}`}
                  target="_blank"
                  className="line-clamp-2 whitespace-normal hover:text-primary"
                >
                  {b.property?.title}
                </Link>
                <p className="mt-1 text-xs text-muted-foreground">Sent {formatDate(b.createdAt)}</p>
              </TableCell>
              <TableCell className="max-w-64">
                <TypeBadge type={b.type} />
                {b.date && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    {b.type === "rent" ? "Move in " : ""}
                    {formatDate(b.date)}
                    {b.time ? ` · ${b.time}` : ""}
                  </p>
                )}
                {b.message && (
                  <p
                    className="mt-1 line-clamp-2 text-xs whitespace-normal text-muted-foreground"
                    title={b.message}
                  >
                    “{b.message}”
                  </p>
                )}
              </TableCell>
              <TableCell>
                <StatusBadge status={b.status} />
                {b.amount > 0 && (
                  <p className="mt-1.5 text-xs text-muted-foreground">{formatPrice(b.amount)}</p>
                )}
                {b.payment && (
                  <p className="text-[11px] text-emerald-300">
                    {b.payment.provider === "stripe" ? "Stripe" : b.payment.method} ·{" "}
                    {b.payment.transactionId}
                  </p>
                )}
              </TableCell>
              <TableCell>
                {b.status === "pending" ? (
                  <div className="flex flex-wrap justify-end gap-1.5">
                    <ActionButton
                      action={() => reviewBooking(b.id, "approved")}
                      variant="success"
                      icon={Check}
                    >
                      Approve
                    </ActionButton>
                    <ActionButton
                      action={() => reviewBooking(b.id, "rejected")}
                      confirm="Reject?"
                      variant="danger"
                      icon={X}
                    >
                      Reject
                    </ActionButton>
                  </div>
                ) : (
                  <p className="text-right text-xs text-muted-foreground">
                    {b.reviewedBy ? `by ${b.reviewedBy.name}` : "-"}
                    {b.updatedAt && <span className="block">{formatDate(b.updatedAt)}</span>}
                  </p>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableCard>
  );
}
