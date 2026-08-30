"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { formatPct } from "@/lib/format";

export function KpiCard({
  label,
  value,
  delta,
  hint,
  icon: Icon,
  spark,
  accent = "#34d399",
  delay = 0,
}: {
  label: string;
  value: string;
  delta?: number;
  hint?: string;
  icon: LucideIcon;
  spark?: { v: number }[];
  accent?: string;
  delay?: number;
}) {
  const up = (delta ?? 0) >= 0;
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className="kpi-card group relative overflow-hidden"
    >
      <div className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full opacity-40 blur-2xl" style={{ background: accent }} />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/45">{label}</p>
          <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-white sm:text-[1.7rem]">{value}</p>
        </div>
        <div className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5 text-white/80">
          <Icon size={18} />
        </div>
      </div>
      <div className="mt-4 flex items-end justify-between gap-3">
        <div className="min-h-[18px] text-xs">
          {delta != null ? (
            <span className={up ? "text-emerald-300" : "text-rose-300"}>
              {formatPct(delta)} <span className="text-white/40">vs prior half</span>
            </span>
          ) : hint ? (
            <span className="text-white/40">{hint}</span>
          ) : null}
        </div>
        {spark && spark.length > 1 ? (
          <div className="h-10 w-24 opacity-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={spark} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id={`spark-${label}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={accent} stopOpacity={0.7} />
                    <stop offset="100%" stopColor={accent} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="v" stroke={accent} fill={`url(#spark-${label})`} strokeWidth={1.6} dot={false} isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : null}
      </div>
    </motion.article>
  );
}
