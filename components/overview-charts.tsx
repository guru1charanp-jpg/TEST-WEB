"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Treemap,
  XAxis,
  YAxis,
} from "recharts";
import { axis, ChartCard, ChartTooltip, PALETTE } from "@/components/chart-card";
import { formatBRL, formatInt, monthLabel } from "@/lib/format";
import { useDashboard } from "@/lib/filters";

export function OverviewCharts() {
  const { data } = useDashboard();
  const trend = data.monthly.map((m) => ({
    ...m,
    label: monthLabel(m.month),
  }));

  return (
    <div className="mt-6 grid gap-4 xl:grid-cols-3">
      <ChartCard title="Revenue trajectory" subtitle="GMV with order overlay" className="xl:col-span-2 min-h-[360px]">
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={trend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="label" tick={axis.tick} axisLine={false} tickLine={false} interval={2} />
              <YAxis yAxisId="l" tick={axis.tick} axisLine={false} tickLine={false} tickFormatter={(v) => formatInt(v / 1000) + "k"} />
              <YAxis yAxisId="r" orientation="right" tick={axis.tick} axisLine={false} tickLine={false} />
              <ChartTooltip formatter={(v, n) => [n === "revenue" ? formatBRL(Number(v)) : formatInt(Number(v)), n]} />
              <Area yAxisId="l" type="monotone" dataKey="revenue" stroke="#34d399" fill="url(#revFill)" strokeWidth={2.4} />
              <Line yAxisId="r" type="monotone" dataKey="orders" stroke="#818cf8" strokeWidth={2} dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>

      <ChartCard title="Fulfillment mix" subtitle="Delivered / delayed / canceled">
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data.status} dataKey="value" nameKey="name" innerRadius={68} outerRadius={104} paddingAngle={3} stroke="none">
                {data.status.map((s) => (
                  <Cell key={s.name} fill={s.fill} />
                ))}
              </Pie>
              <ChartTooltip formatter={(v) => formatInt(Number(v))} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>

      <ChartCard title="Quarterly GMV" subtitle="Seasonality across the catalog window" className="min-h-[300px]">
        <div className="h-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.quarterly}>
              <defs>
                <linearGradient id="qFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="quarter" tick={axis.tick} axisLine={false} tickLine={false} />
              <YAxis tick={axis.tick} axisLine={false} tickLine={false} tickFormatter={(v) => formatInt(v / 1e6) + "M"} />
              <ChartTooltip formatter={(v) => formatBRL(Number(v))} />
              <Area type="monotone" dataKey="value" stroke="#22d3ee" fill="url(#qFill)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>

      <ChartCard title="Top states" subtitle="Demand concentration" className="xl:col-span-2">
        <div className="h-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.states.slice(0, 10)} layout="vertical" margin={{ left: 28 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" horizontal={false} />
              <XAxis type="number" tick={axis.tick} axisLine={false} tickLine={false} tickFormatter={(v) => formatInt(v / 1000) + "k"} />
              <YAxis type="category" dataKey="id" tick={axis.tick} axisLine={false} tickLine={false} width={36} />
              <ChartTooltip formatter={(v) => formatBRL(Number(v))} />
              <Bar dataKey="revenue" radius={[0, 8, 8, 0]} fill="#34d399" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>

      <ChartCard title="Category treemap" subtitle="Revenue contribution" className="xl:col-span-3">
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <Treemap
              data={data.categories.map((c, i) => ({ name: c.name, size: Math.round(c.revenue), fill: PALETTE[i % PALETTE.length] }))}
              dataKey="size"
              stroke="rgba(7,11,20,0.65)"
              aspectRatio={16 / 6}
            />
          </ResponsiveContainer>
        </div>
      </ChartCard>
    </div>
  );
}
