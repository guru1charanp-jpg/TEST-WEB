"use client";

import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import { MapPinned, Navigation, Users } from "lucide-react";
import { BrazilHexMap } from "@/components/brazil-hexmap";
import { axis, ChartCard, ChartTooltip } from "@/components/chart-card";
import { KpiCard } from "@/components/kpi-card";
import { useDashboard } from "@/lib/filters";
import { formatBRL, formatDays, formatInt } from "@/lib/format";

export default function GeoPage() {
  const { data } = useDashboard();
  const [metric, setMetric] = useState<"revenue" | "orders" | "deliveryDays" | "delayRate">("revenue");
  const top = data.states[0];
  const regions = ["Southeast", "South", "Northeast", "Midwest", "North"].map((region) => {
    const rows = data.states.filter((s) => s.region === region);
    return {
      region,
      revenue: rows.reduce((s, r) => s + r.revenue, 0),
      orders: rows.reduce((s, r) => s + r.orders, 0),
    };
  });

  return (
    <div>
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-emerald-200/70">Geographic intelligence</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white">Brazil demand cartogram</h1>
        </div>
        <div className="flex gap-1 rounded-2xl border border-white/10 bg-white/5 p-1">
          {(["revenue", "orders", "deliveryDays", "delayRate"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMetric(m)}
              className={`rounded-xl px-3 py-1.5 text-xs capitalize ${metric === m ? "bg-emerald-400/20 text-emerald-100" : "text-white/50"}`}
            >
              {m === "delayRate" ? "delay" : m === "deliveryDays" ? "SLA" : m}
            </button>
          ))}
        </div>
      </header>
      <div className="grid gap-4 sm:grid-cols-3">
        <KpiCard label="Lead state" value={top?.id ?? "—"} icon={MapPinned} hint={top ? formatBRL(top.revenue) : ""} />
        <KpiCard label="States in view" value={formatInt(data.states.length)} icon={Navigation} accent="#22d3ee" />
        <KpiCard label="Slowest SLA" value={formatDays([...data.states].sort((a, b) => b.deliveryDays - a.deliveryDays)[0]?.deliveryDays ?? 0)} icon={Users} accent="#fbbf24" hint={[...data.states].sort((a, b) => b.deliveryDays - a.deliveryDays)[0]?.name} />
      </div>
      <div className="mt-6 grid gap-4 xl:grid-cols-5">
        <ChartCard title="Interactive hex cartogram" subtitle="Click states to pin global filters" className="xl:col-span-3">
          <BrazilHexMap metric={metric} />
        </ChartCard>
        <ChartCard title="Macro-regions" className="xl:col-span-2">
          <div className="h-[420px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={regions} layout="vertical" margin={{ left: 72 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" horizontal={false} />
                <XAxis type="number" tick={axis.tick} axisLine={false} tickLine={false} tickFormatter={(v) => formatInt(v / 1000) + "k"} />
                <YAxis type="category" dataKey="region" tick={axis.tick} axisLine={false} tickLine={false} width={80} />
                <ChartTooltip formatter={(v) => formatBRL(Number(v))} />
                <Bar dataKey="revenue" fill="#34d399" radius={[0, 10, 10, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <section className="panel xl:col-span-5 overflow-x-auto">
          <h3 className="mb-4 text-sm font-semibold text-white/90">State ledger</h3>
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="text-[11px] uppercase tracking-[0.14em] text-white/40">
              <tr>
                {["State", "Region", "Revenue", "Orders", "Customers", "Delivery", "Delay"].map((h) => (
                  <th key={h} className="pb-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.states.map((s) => (
                <tr key={s.id} className="border-t border-white/6 text-white/80">
                  <td className="py-2.5 font-medium text-white">{s.id} · {s.name}</td>
                  <td>{s.region}</td>
                  <td className="font-mono">{formatBRL(s.revenue)}</td>
                  <td className="font-mono">{formatInt(s.orders)}</td>
                  <td className="font-mono">{formatInt(s.customers)}</td>
                  <td className="font-mono">{s.deliveryDays.toFixed(1)}d</td>
                  <td className="font-mono text-amber-200">{(s.delayRate * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
