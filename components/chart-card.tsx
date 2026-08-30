"use client";

import type { ReactNode } from "react";
import {
  Tooltip as ReTooltip,
  type TooltipProps,
} from "recharts";

export const PALETTE = ["#34d399", "#22d3ee", "#818cf8", "#f0abfc", "#fbbf24", "#fb7185", "#2dd4bf", "#a3e635"];

export const axis = {
  stroke: "rgba(226,232,255,0.28)",
  tick: { fill: "rgba(226,232,255,0.55)", fontSize: 11, fontFamily: "var(--font-geist-mono)" },
};

export function ChartTooltip(props: TooltipProps<number, string>) {
  return (
    <ReTooltip
      {...props}
      cursor={{ stroke: "rgba(52,211,153,0.35)", strokeWidth: 1 }}
      contentStyle={{
        background: "rgba(8,12,20,0.92)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 14,
        backdropFilter: "blur(16px)",
        boxShadow: "0 18px 40px rgba(0,0,0,0.35)",
        color: "#e8eefc",
        fontSize: 12,
      }}
      labelStyle={{ color: "#9aa8c7", marginBottom: 4 }}
    />
  );
}

export function ChartCard({
  title,
  subtitle,
  action,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`panel overflow-hidden ${className}`}>
      <header className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold tracking-wide text-white/90">{title}</h3>
          {subtitle ? <p className="mt-1 text-xs text-white/45">{subtitle}</p> : null}
        </div>
        {action}
      </header>
      {children}
    </section>
  );
}
