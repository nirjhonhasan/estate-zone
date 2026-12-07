"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Pencil, Star, Trash2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatPrice } from "@/lib/format";
import { clientFetch } from "@/lib/token/clientToken";
import ActionButton from "../../shared/ActionButton";
import SearchBox from "../../shared/SearchBox";
import FilterTabs from "../../shared/FilterTabs";
import TableCard from "../../shared/TableCard";

// Search + filter + table of properties
export default function PropertiesTable({ properties }) {
  const router = useRouter();
  const [search, setSearch] = useState("");

  // Delete on estate-server with the admin's JWT, then reload the list
  async function deleteProperty(id) {
    try {
      await clientFetch(`/api/properties/${id}`, { method: "DELETE" });
      router.refresh();
      return { ok: true };
    } catch (error) {
      return { ok: false, error: error.message };
    }
  }
  const [purpose, setPurpose] = useState("all");

  const text = search.toLowerCase();
  const shown = properties.filter(
    (p) =>
      (purpose === "all" || p.purpose === purpose) &&
      [p.title, p.city, p.area, p.category].some((v) => v?.toLowerCase().includes(text)),
  );

  const tabs = [
    { label: "All", value: "all", count: properties.length },
    {
      label: "For sale",
      value: "sale",
      count: properties.filter((p) => p.purpose === "sale").length,
    },
    {
      label: "For rent",
      value: "rent",
      count: properties.filter((p) => p.purpose === "rent").length,
    },
  ];

  return (
    <TableCard
      toolbar={
        <>
          <FilterTabs tabs={tabs} value={purpose} onChange={setPurpose} />
          <SearchBox value={search} onChange={setSearch} placeholder="Search title, city, type" />
        </>
      }
      empty={
        shown.length === 0 &&
        (properties.length === 0
          ? "No properties yet. Click “Add property” to list the first one."
          : "No properties match your search.")
      }
    >
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Property</TableHead>
            <TableHead className="hidden lg:table-cell">Type</TableHead>
            <TableHead>Price</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {shown.map((p) => (
            <TableRow key={p.id}>
              <TableCell>
                <div className="flex min-w-56 items-center gap-3">
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-muted">
                    {p.image && (
                      <Image
                        src={p.image}
                        alt=""
                        fill
                        unoptimized
                        sizes="56px"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 font-medium">
                      <span className="truncate">{p.title}</span>
                      {p.featured && (
                        <Star className="size-3.5 shrink-0 fill-primary text-primary" />
                      )}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {[p.area, p.city].filter(Boolean).join(", ")}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="hidden lg:table-cell">
                <p className="capitalize">{p.category}</p>
                <p className="text-xs text-muted-foreground">
                  {p.purpose === "rent" ? "For rent" : "For sale"}
                </p>
              </TableCell>
              <TableCell className="font-medium whitespace-nowrap text-primary">
                {formatPrice(p.price)}
                {p.purpose === "rent" && (
                  <span className="text-xs text-muted-foreground"> /mo</span>
                )}
              </TableCell>
              <TableCell>
                <div className="flex items-center justify-end gap-1.5">
                  <Link
                    href={`/properties/${p.id}`}
                    target="_blank"
                    title="View on website"
                    className="inline-flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <ExternalLink className="size-3.5" />
                  </Link>
                  <Link
                    href={`/dashboard/properties/${p.id}/edit`}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border px-3 text-xs font-medium transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <Pencil className="size-3.5" /> Edit
                  </Link>
                  <ActionButton
                    action={() => deleteProperty(p.id)}
                    confirm="Delete?"
                    variant="danger"
                    icon={Trash2}
                  >
                    <span className="max-sm:hidden">Delete</span>
                  </ActionButton>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableCard>
  );
}
