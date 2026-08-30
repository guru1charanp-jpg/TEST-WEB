"use client";

import dynamic from "next/dynamic";
import { Banknote, Clock3, ShoppingBag, Users } from "lucide-react";
import { KpiCard } from "@/components/kpi-card";
import { useDashboard } from "@/lib/filters";
import { formatBRL, formatDays, formatInt } from "@/lib/format";

const OverviewCharts = dynamic(() => import("@/components/overview-charts").then((m) => m.OverviewCharts), {
  ssr: false,
  loading: () => <div className="mt-6 h-[720px] animate-pulse rounded-3xl bg-white/5" />,
});

export default function OverviewPage() {
  const { data } = useDashboard();
  const spark = data.monthly.map((m) => ({ v: m.revenue }));
  const sparkO = data.monthly.map((m) => ({ v: m.orders }));

  return (
    <div>
      <header className="mb-6">
        <p className="text-[11px] uppercase tracking-[0.22em] text-emerald-200/70">Executive overview</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white">Marketplace command center</h1>
        <p className="mt-2 max-w-2xl text-sm text-white/50">
          High-density GMV, order, and fulfillment telemetry for the Olist Brazilian e-commerce catalog — filters cascade across every module.
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Total revenue" value={formatBRL(data.kpis.revenue)} delta={data.kpis.growth} icon={Banknote} spark={spark} />
        <KpiCard label="Orders" value={formatInt(data.kpis.orders)} icon={ShoppingBag} spark={sparkO} accent="#818cf8" delay={0.05} hint="Completed + in-flight demand" />
        <KpiCard label="Unique customers" value={formatInt(data.kpis.customers)} icon={Users} accent="#22d3ee" delay={0.1} hint="Customer unique IDs in window" />
        <KpiCard label="Avg delivery" value={formatDays(data.kpis.deliveryDays)} icon={Clock3} accent="#fbbf24" delay={0.15} hint={`AOV ${formatBRL(data.kpis.aov, true)}`} />
      </div>
      <OverviewCharts />
    </div>
  );
}
