"use client";

import { BadgeCheck, Store, Timer, TriangleAlert } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import { axis, ChartCard, ChartTooltip } from "@/components/chart-card";
import { KpiCard } from "@/components/kpi-card";
import { useDashboard } from "@/lib/filters";
import { formatBRL, formatInt } from "@/lib/format";

export default function SellersPage() {
  const { data } = useDashboard();
  const sellers = data.sellers;
  const avgDelay = sellers.reduce((s, x) => s + x.delayRate, 0) / (sellers.length || 1);
  const avgCancel = sellers.reduce((s, x) => s + x.cancelRate, 0) / (sellers.length || 1);

  return (
    <div>
      <header className="mb-6">
        <p className="text-[11px] uppercase tracking-[0.22em] text-indigo-200/70">Seller performance</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white">Merchant leaderboard & risk</h1>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Active sellers" value={formatInt(sellers.length)} icon={Store} accent="#818cf8" />
        <KpiCard label="Top GMV" value={formatBRL(sellers[0]?.revenue ?? 0)} icon={BadgeCheck} hint={sellers[0]?.name} />
        <KpiCard label="Avg delay rate" value={`${(avgDelay * 100).toFixed(1)}%`} icon={Timer} accent="#fbbf24" />
        <KpiCard label="Avg cancel rate" value={`${(avgCancel * 100).toFixed(1)}%`} icon={TriangleAlert} accent="#fb7185" />
      </div>
      <div className="mt-6 grid gap-4 xl:grid-cols-5">
        <ChartCard title="GMV by merchant" className="xl:col-span-3">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sellers.slice(0, 12)}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="name" tick={axis.tick} axisLine={false} tickLine={false} interval={0} angle={-28} textAnchor="end" height={72} />
                <YAxis tick={axis.tick} axisLine={false} tickLine={false} tickFormatter={(v) => formatInt(v / 1000) + "k"} />
                <ChartTooltip formatter={(v) => formatBRL(Number(v))} />
                <Bar dataKey="revenue" fill="#818cf8" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="Delay vs cancel" className="xl:col-span-2">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sellers.slice(0, 8)}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="id" tick={axis.tick} axisLine={false} tickLine={false} />
                <YAxis tick={axis.tick} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v * 100).toFixed(0)}%`} />
                <ChartTooltip formatter={(v) => `${(Number(v) * 100).toFixed(1)}%`} />
                <Bar dataKey="delayRate" fill="#fbbf24" radius={[6, 6, 0, 0]} />
                <Bar dataKey="cancelRate" fill="#fb7185" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <section className="panel xl:col-span-5 overflow-x-auto">
          <h3 className="mb-4 text-sm font-semibold text-white/90">Leaderboard</h3>
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="text-[11px] uppercase tracking-[0.14em] text-white/40">
              <tr>
                {["Seller", "City", "Orders", "Revenue", "Delay", "Cancel", "SLA", "Rating"].map((h) => (
                  <th key={h} className="pb-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sellers.map((s, i) => (
                <tr key={s.id} className="border-t border-white/6 text-white/80">
                  <td className="py-3">
                    <span className="mr-2 font-mono text-[11px] text-white/35">{String(i + 1).padStart(2, "0")}</span>
                    {s.name}
                  </td>
                  <td>{s.city} · {s.state}</td>
                  <td className="font-mono">{formatInt(s.orders)}</td>
                  <td className="font-mono">{formatBRL(s.revenue)}</td>
                  <td className="font-mono text-amber-200">{(s.delayRate * 100).toFixed(1)}%</td>
                  <td className="font-mono text-rose-200">{(s.cancelRate * 100).toFixed(1)}%</td>
                  <td className="font-mono">{s.avgDelivery.toFixed(1)}d</td>
                  <td className="font-mono text-emerald-200">{s.rating.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
