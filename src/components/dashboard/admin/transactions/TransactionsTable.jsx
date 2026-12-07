"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate, formatPrice } from "@/lib/format";
import TypeBadge from "../../shared/TypeBadge";
import SearchBox from "../../shared/SearchBox";
import FilterTabs from "../../shared/FilterTabs";
import TableCard from "../../shared/TableCard";

// Search + Buy / Rent / Visit tabs + CSV download. Click a row to open its details.
export default function TransactionsTable({ transactions }) {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");

  const text = search.toLowerCase();
  const shown = transactions.filter(
    (t) =>
      (type === "all" || t.type === type) &&
      [t.user?.name, t.user?.email, t.property?.title, t.transactionId].some((v) =>
        v?.toLowerCase().includes(text),
      ),
  );

  const tabs = [
    { label: "All", value: "all", count: transactions.length },
    { label: "Buy", value: "buy", count: transactions.filter((t) => t.type === "buy").length },
    { label: "Rent", value: "rent", count: transactions.filter((t) => t.type === "rent").length },
    {
      label: "Visit",
      value: "visit",
      count: transactions.filter((t) => t.type === "visit").length,
    },
  ];

  return (
    <TableCard
      toolbar={
        <>
          <FilterTabs tabs={tabs} value={type} onChange={setType} />
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <SearchBox
              value={search}
              onChange={setSearch}
              placeholder="Search customer, property, ID"
            />
            <button
              type="button"
              onClick={() => downloadCsv(shown)}
              disabled={shown.length === 0}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-border px-4 text-sm transition-colors hover:border-primary hover:text-primary disabled:opacity-50"
            >
              <Download className="size-4" /> CSV
            </button>
          </div>
        </>
      }
      empty={
        shown.length === 0 &&
        (transactions.length === 0
          ? "No payments yet. They show up here after customers pay."
          : "No payments match.")
      }
    >
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Date</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Property</TableHead>
            <TableHead>Type</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead>Transaction ID</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {shown.map((t) => (
            <TableRow key={t.id} className="group">
              <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                {formatDate(t.paidAt, true)}
              </TableCell>
              <TableCell>
                <p className="font-medium">{t.user?.name}</p>
                <p className="text-xs text-muted-foreground">{t.user?.email}</p>
              </TableCell>
              <TableCell className="max-w-56">
                <p className="truncate">{t.property?.title}</p>
              </TableCell>
              <TableCell>
                <TypeBadge type={t.type} />
              </TableCell>
              <TableCell className="text-right whitespace-nowrap">
                <p className="font-semibold text-emerald-300">{formatPrice(t.amount)}</p>
                {t.refunded > 0 && (
                  <p className="text-[10px] text-red-300">−{formatPrice(t.refunded)} refunded</p>
                )}
              </TableCell>
              <TableCell>
                <p
                  className="max-w-40 truncate font-mono text-[11px] text-muted-foreground"
                  title={t.transactionId}
                >
                  {t.transactionId}
                </p>
                <p className="text-[10px] text-muted-foreground">
                  {t.provider === "stripe" ? "Card · Stripe" : t.method}
                </p>
              </TableCell>
              <TableCell className="text-right">
                <Link
                  href={`/dashboard/transactions/${t.id}`}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-border px-3 text-xs transition-colors group-hover:border-primary/50 hover:bg-primary hover:text-primary-foreground"
                >
                  Details <ArrowUpRight className="size-3.5" />
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableCard>
  );
}

// Save the shown rows as a .csv file (opens in Excel / Google Sheets)
function downloadCsv(rows) {
  const header = [
    "Date",
    "Customer",
    "Email",
    "Property",
    "Type",
    "Amount (BDT)",
    "Refunded (BDT)",
    "Method",
    "Transaction ID",
  ];
  const lines = rows.map((t) => [
    t.paidAt,
    t.user?.name,
    t.user?.email,
    t.property?.title,
    t.type,
    t.amount,
    t.refunded || 0,
    t.provider === "stripe" ? "Stripe card" : t.method,
    t.transactionId,
  ]);
  // Wrap every value in quotes so commas inside titles don't break the columns
  const csv = [header, ...lines]
    .map((row) => row.map((v) => `"${String(v ?? "").replaceAll('"', '""')}"`).join(","))
    .join("\n");

  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  link.download = `transactions-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
}
