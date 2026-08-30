"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  XAxis,
  YAxis,
} from "recharts";
import { CircleAlert, PackageCheck, Timer, Truck } from "lucide-react";
import { axis, ChartCard, ChartTooltip } from "@/components/chart-card";
import { KpiCard } from "@/components/kpi-card";
import { useDashboard } from "@/lib/filters";
import { formatBRL, formatDays, formatInt, monthLabel } from "@/lib/format";

export default function LogisticsPage() {
  const { data } = useDashboard();
  const trend = data.monthly.map((m) => ({
    label: monthLabel(m.month),
    delayed: m.delayed,
    onTime: m.onTime,
    freight: m.freight,
  }));

  const delayVsReview = data.states.slice(0, 16).map((s) => ({
    state: s.id,
    delay: s.delayRate * 100,
    days: s.deliveryDays,
    freight: s.freight / Math.max(s.orders, 1),
  }));

  return (
    <div>
      <header className="mb-6">
        <p className="text-[11px] uppercase tracking-[0.22em] text-amber-200/70">Logistics performance</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white">SLA, delay leakage, freight efficiency</h1>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="On-time rate" value={`${(data.kpis.onTimeRate * 100).toFixed(1)}%`} icon={PackageCheck} />
        <KpiCard label="Delayed orders" value={formatInt(data.kpis.delayRate * data.kpis.orders)} icon={Timer} accent="#fbbf24" hint={`${(data.kpis.delayRate * 100).toFixed(1)}% of volume`} />
        <KpiCard label="Cancel / unavailable" value={`${(data.kpis.cancelRate * 100).toFixed(1)}%`} icon={CircleAlert} accent="#fb7185" />
        <KpiCard label="Avg freight" value={formatBRL(data.kpis.orders ? data.kpis.freight / data.kpis.orders : 0, true)} icon={Truck} accent="#22d3ee" hint={formatDays(data.kpis.deliveryDays)} />
      </div>
      <div className="mt-6 grid gap-4 xl:grid-cols-2">
        <ChartCard title="On-time vs delayed" subtitle="Monthly fulfillment quality">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trend}>
                <defs>
                  <linearGradient id="ot" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#34d399" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="dl" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#fbbf24" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="label" tick={axis.tick} axisLine={false} tickLine={false} interval={2} />
                <YAxis tick={axis.tick} axisLine={false} tickLine={false} />
                <ChartTooltip />
                <Area type="monotone" dataKey="onTime" stroke="#34d399" fill="url(#ot)" stackId="1" />
                <Area type="monotone" dataKey="delayed" stroke="#fbbf24" fill="url(#dl)" stackId="1" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="Shipping days by state">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.states.slice(0, 12)}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="id" tick={axis.tick} axisLine={false} tickLine={false} />
                <YAxis tick={axis.tick} axisLine={false} tickLine={false} />
                <ChartTooltip formatter={(v) => `${Number(v).toFixed(1)} days`} />
                <Bar dataKey="deliveryDays" fill="#fbbf24" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="Freight cost vs delivery time" subtitle="State-level efficiency frontier">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="days" name="Days" tick={axis.tick} axisLine={false} tickLine={false} />
                <YAxis dataKey="freight" name="Freight" tick={axis.tick} axisLine={false} tickLine={false} />
                <ChartTooltip />
                <Scatter data={delayVsReview} fill="#22d3ee">
                  {delayVsReview.map((s) => (
                    <Cell key={s.state} fill={s.delay > 12 ? "#fb7185" : "#22d3ee"} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="Freight spend">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trend}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="label" tick={axis.tick} axisLine={false} tickLine={false} interval={2} />
                <YAxis tick={axis.tick} axisLine={false} tickLine={false} tickFormatter={(v) => formatInt(v / 1000) + "k"} />
                <ChartTooltip formatter={(v) => formatBRL(Number(v))} />
                <Area type="monotone" dataKey="freight" stroke="#22d3ee" strokeWidth={2} fill="#22d3ee" fillOpacity={0.18} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
