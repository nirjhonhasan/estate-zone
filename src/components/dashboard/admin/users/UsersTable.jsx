"use client";

import { useState } from "react";
import { ShieldCheck, UserRound } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import UserAvatar from "@/components/user/UserAvatar";
import RoleBadge from "@/components/user/RoleBadge";
import { formatDate } from "@/lib/format";
import { setUserRole } from "@/lib/actions/adminUsers";
import ActionButton from "../../shared/ActionButton";
import SearchBox from "../../shared/SearchBox";
import FilterTabs from "../../shared/FilterTabs";
import TableCard from "../../shared/TableCard";

// Search + filter + the table of users
export default function UsersTable({ users, currentUserId }) {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");

  const text = search.toLowerCase();
  const shown = users.filter(
    (u) =>
      (role === "all" || u.role === role) &&
      (u.name.toLowerCase().includes(text) || u.email.toLowerCase().includes(text)),
  );

  const tabs = [
    { label: "All", value: "all", count: users.length },
    { label: "Admins", value: "admin", count: users.filter((u) => u.role === "admin").length },
    {
      label: "Customers",
      value: "customer",
      count: users.filter((u) => u.role !== "admin").length,
    },
  ];

  return (
    <TableCard
      toolbar={
        <>
          <FilterTabs tabs={tabs} value={role} onChange={setRole} />
          <SearchBox value={search} onChange={setSearch} placeholder="Search name or email" />
        </>
      }
      empty={shown.length === 0 && "No users found."}
    >
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>User</TableHead>
            <TableHead>Role</TableHead>
            <TableHead className="hidden md:table-cell">Requests</TableHead>
            <TableHead className="hidden md:table-cell">Joined</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {shown.map((user) => {
            const isMe = user.id === currentUserId;
            const isAdmin = user.role === "admin";
            return (
              <TableRow key={user.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <UserAvatar user={user} className="size-9" textClassName="text-[10px]" />
                    <div className="min-w-0">
                      <p className="font-medium">
                        {user.name} {isMe && <span className="text-xs text-primary">(you)</span>}
                      </p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <RoleBadge role={user.role} />
                </TableCell>
                <TableCell className="hidden md:table-cell">{user.bookings}</TableCell>
                <TableCell className="hidden text-muted-foreground md:table-cell">
                  {formatDate(user.createdAt)}
                </TableCell>
                <TableCell className="text-right">
                  {isMe ? (
                    <span className="text-xs text-muted-foreground">-</span>
                  ) : isAdmin ? (
                    <ActionButton
                      action={() => setUserRole(user.id, "customer")}
                      confirm="Remove admin?"
                      icon={UserRound}
                    >
                      Make customer
                    </ActionButton>
                  ) : (
                    <ActionButton
                      action={() => setUserRole(user.id, "admin")}
                      confirm="Give full access?"
                      variant="primary"
                      icon={ShieldCheck}
                    >
                      Make admin
                    </ActionButton>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableCard>
  );
}
