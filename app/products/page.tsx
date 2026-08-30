"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Treemap,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";
import { Package, Scale, Truck, Wallet } from "lucide-react";
import { axis, ChartCard, ChartTooltip, PALETTE } from "@/components/chart-card";
import { KpiCard } from "@/components/kpi-card";
import { useDashboard } from "@/lib/filters";
import { formatBRL, formatInt } from "@/lib/format";

export default function ProductsPage() {
  const { data } = useDashboard();
  const top = data.categories[0];
  const avgFreight = data.kpis.orders ? data.kpis.freight / data.kpis.orders : 0;

  return (
    <div>
      <header className="mb-6">
        <p className="text-[11px] uppercase tracking-[0.22em] text-fuchsia-200/70">Product analytics</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white">Assortment, freight drag, and mix</h1>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Top category" value={top?.name ?? "—"} icon={Package} accent="#f0abfc" hint={top ? formatBRL(top.revenue) : ""} />
        <KpiCard label="Categories" value={formatInt(data.categories.length)} icon={Wallet} accent="#818cf8" />
        <KpiCard label="Avg freight / order" value={formatBRL(avgFreight, true)} icon={Truck} accent="#22d3ee" />
        <KpiCard label="Catalog GMV" value={formatBRL(data.kpis.revenue)} icon={Scale} />
      </div>
      <div className="mt-6 grid gap-4 xl:grid-cols-5">
        <ChartCard title="Revenue by category" className="xl:col-span-3">
          <div className="h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.categories} margin={{ bottom: 64 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="name" tick={axis.tick} axisLine={false} tickLine={false} interval={0} angle={-32} textAnchor="end" height={70} />
                <YAxis tick={axis.tick} axisLine={false} tickLine={false} tickFormatter={(v) => formatInt(v / 1000) + "k"} />
                <ChartTooltip formatter={(v) => formatBRL(Number(v))} />
                <Bar dataKey="revenue" radius={[8, 8, 0, 0]}>
                  {data.categories.map((_, i) => (
                    <Cell key={i} fill={PALETTE[i % PALETTE.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="Share treemap" className="xl:col-span-2">
          <div className="h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <Treemap
                data={data.categories.map((c, i) => ({ name: c.name, size: c.revenue, fill: PALETTE[i % PALETTE.length] }))}
                dataKey="size"
                stroke="rgba(7,11,20,0.6)"
              />
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="Price vs freight scatter" subtitle="Shipping efficiency by sampled SKU clusters" className="xl:col-span-3">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="price" name="Price" tick={axis.tick} axisLine={false} tickLine={false} />
                <YAxis dataKey="freight" name="Freight" tick={axis.tick} axisLine={false} tickLine={false} />
                <ZAxis dataKey="weight" range={[40, 180]} />
                <ChartTooltip />
                <Scatter data={data.scatter} fill="#34d399" fillOpacity={0.75} />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="Weight intensity" subtitle="Kg moved by category" className="xl:col-span-2">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.categories.slice(0, 8)} layout="vertical" margin={{ left: 88 }}>
                <XAxis type="number" tick={axis.tick} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" tick={axis.tick} axisLine={false} tickLine={false} width={80} />
                <ChartTooltip />
                <Bar dataKey="weightKg" fill="#22d3ee" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
