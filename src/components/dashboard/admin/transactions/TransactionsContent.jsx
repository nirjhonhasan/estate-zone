import { CalendarRange, Calculator, Receipt, Wallet } from "lucide-react";
import { requireAdmin } from "@/lib/session";
import { getTransactions, getTransactionStats } from "@/lib/transactions";
import { formatPrice, shortPrice } from "@/lib/format";
import PageHeader from "../../PageHeader";
import StatCard from "../../StatCard";
import TransactionsTable from "./TransactionsTable";

// Admin only: money received, with totals on top and the full list below
export default async function TransactionsContent() {
  await requireAdmin();
  const list = await getTransactions();
  const stats = getTransactionStats(list);

  return (
    <>
      <PageHeader
        eyebrow="Admin panel"
        title="Transactions"
        subtitle="Every payment customers made through Stripe."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Wallet}
          label="Total received"
          value={shortPrice(stats.total)}
          note={
            stats.refunded
              ? `${formatPrice(stats.total)} · after ${shortPrice(stats.refunded)} refunds`
              : formatPrice(stats.total)
          }
        />
        <StatCard
          icon={Receipt}
          label="Transactions"
          value={stats.count}
          note={`Buy ${shortPrice(stats.buy)} · Rent ${shortPrice(stats.rent)} · Visit ${shortPrice(stats.visit)}`}
          className="delay-75"
        />
        <StatCard
          icon={CalendarRange}
          label="This month"
          value={shortPrice(stats.monthTotal)}
          note={`${stats.monthCount} payment${stats.monthCount === 1 ? "" : "s"}`}
          className="delay-150"
        />
        <StatCard
          icon={Calculator}
          label="Average"
          value={shortPrice(stats.average)}
          note="Per payment"
          className="delay-200"
        />
      </div>

      <TransactionsTable transactions={list} />
    </>
  );
}
