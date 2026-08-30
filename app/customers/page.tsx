"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Funnel,
  FunnelChart,
  LabelList,
  Pie,
  PieChart,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import { CreditCard, Repeat2, Star, Wallet } from "lucide-react";
import { axis, ChartCard, ChartTooltip, PALETTE } from "@/components/chart-card";
import { KpiCard } from "@/components/kpi-card";
import { useDashboard } from "@/lib/filters";
import { formatBRL, formatInt } from "@/lib/format";

export default function CustomersPage() {
  const { data } = useDashboard();
  const returning = data.kpis.orders - data.kpis.customers;

  return (
    <div>
      <header className="mb-6">
        <p className="text-[11px] uppercase tracking-[0.22em] text-cyan-200/70">Customer intelligence</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white">Who buys, how they pay, how they rate</h1>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Active buyers" value={formatInt(data.kpis.customers)} icon={Repeat2} accent="#22d3ee" />
        <KpiCard label="Repeat surplus" value={formatInt(Math.max(0, returning))} icon={Wallet} accent="#818cf8" hint="Orders beyond unique buyers" />
        <KpiCard label="Avg review" value={data.kpis.reviewAvg.toFixed(2)} icon={Star} accent="#fbbf24" />
        <KpiCard label="Card mix" value={`${Math.round((data.payments[0]?.share ?? 0) * 100)}%`} icon={CreditCard} accent="#f0abfc" hint="Primary payment share" />
      </div>
      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <ChartCard title="RFM segments" subtitle="Value vs headcount" className="xl:col-span-2">
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.rfm}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="segment" tick={axis.tick} axisLine={false} tickLine={false} />
                <YAxis tick={axis.tick} axisLine={false} tickLine={false} tickFormatter={(v) => formatInt(v / 1000) + "k"} />
                <ChartTooltip />
                <Bar dataKey="customers" radius={[8, 8, 0, 0]}>
                  {data.rfm.map((r) => (
                    <Cell key={r.segment} fill={r.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="Payment methods">
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data.payments} dataKey="revenue" nameKey="name" innerRadius={60} outerRadius={96} paddingAngle={2} stroke="none">
                  {data.payments.map((_, i) => (
                    <Cell key={i} fill={PALETTE[i]} />
                  ))}
                </Pie>
                <ChartTooltip formatter={(v) => formatBRL(Number(v))} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="Review score mix">
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.reviewDist}>
                <XAxis dataKey="score" tick={axis.tick} axisLine={false} tickLine={false} />
                <YAxis tick={axis.tick} axisLine={false} tickLine={false} />
                <ChartTooltip formatter={(v) => formatInt(Number(v))} />
                <Bar dataKey="count" fill="#fbbf24" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="Installment behavior">
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart innerRadius="22%" outerRadius="100%" data={data.installments.map((d, i) => ({ ...d, fill: PALETTE[i], value: d.share * 100 }))} startAngle={90} endAngle={-270}>
                <RadialBar dataKey="value" cornerRadius={8} />
                <ChartTooltip formatter={(v) => `${Number(v).toFixed(1)}%`} />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="Customer journey" subtitle="Order → review funnel">
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <FunnelChart>
                <ChartTooltip formatter={(v) => formatInt(Number(v))} />
                <Funnel data={data.funnel} dataKey="value" nameKey="stage" isAnimationActive>
                  {data.funnel.map((_, i) => (
                    <Cell key={i} fill={PALETTE[i % PALETTE.length]} />
                  ))}
                  <LabelList position="right" fill="#e8eefc" dataKey="stage" fontSize={11} />
                </Funnel>
              </FunnelChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
