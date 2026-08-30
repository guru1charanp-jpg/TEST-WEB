"use client";

import { useMemo, useState } from "react";
import { HEX_LAYOUT, STATES } from "@/lib/constants";
import { formatBRL, formatInt } from "@/lib/format";
import { useDashboard } from "@/lib/filters";

const SIZE = 22;

function hexPoints(cx: number, cy: number, size: number) {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 180) * (60 * i - 30);
    pts.push(`${cx + size * Math.cos(a)},${cy + size * Math.sin(a)}`);
  }
  return pts.join(" ");
}

function axialToPixel(q: number, r: number) {
  const x = SIZE * Math.sqrt(3) * (q + r / 2);
  const y = SIZE * 1.5 * r;
  return { x, y };
}

function colorFor(t: number) {
  const stops = [
    [8, 18, 36],
    [16, 78, 92],
    [52, 211, 153],
    [250, 250, 210],
  ];
  const scaled = Math.min(0.999, Math.max(0, t));
  const i = Math.min(stops.length - 2, Math.floor(scaled * (stops.length - 1)));
  const f = scaled * (stops.length - 1) - i;
  const a = stops[i];
  const b = stops[i + 1];
  const c = a.map((v, idx) => Math.round(v + (b[idx] - v) * f));
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
}

export function BrazilHexMap({ metric = "revenue" }: { metric?: "revenue" | "orders" | "deliveryDays" | "delayRate" }) {
  const { data, filters, setFilters } = useDashboard();
  const [hover, setHover] = useState<string | null>(null);

  const byId = useMemo(() => Object.fromEntries(data.states.map((s) => [s.id, s])), [data.states]);
  const values = data.states.map((s) => (metric === "delayRate" || metric === "deliveryDays" ? s[metric] : s[metric]));
  const min = Math.min(...values, 0);
  const max = Math.max(...values, 1);

  const nodes = STATES.map((st) => {
    const layout = HEX_LAYOUT[st.id];
    const { x, y } = axialToPixel(layout.q, layout.r);
    const row = byId[st.id];
    const raw = row ? row[metric] : 0;
    const t = (raw - min) / (max - min || 1);
    return { ...st, x, y, t, row, raw };
  });

  const xs = nodes.map((n) => n.x);
  const ys = nodes.map((n) => n.y);
  const pad = 36;
  const view = `${Math.min(...xs) - pad} ${Math.min(...ys) - pad} ${Math.max(...xs) - Math.min(...xs) + pad * 2} ${Math.max(...ys) - Math.min(...ys) + pad * 2}`;
  const active = nodes.find((n) => n.id === hover);

  return (
    <div className="relative">
      <svg viewBox={view} className="h-[420px] w-full" role="img" aria-label="Brazil state cartogram">
        <defs>
          <filter id="hexglow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {nodes.map((n) => {
          const selected = filters.states.length === 0 || filters.states.includes(n.id);
          return (
            <g
              key={n.id}
              className="cursor-pointer"
              onMouseEnter={() => setHover(n.id)}
              onMouseLeave={() => setHover(null)}
              onClick={() =>
                setFilters((prev) => {
                  const has = prev.states.includes(n.id);
                  return { ...prev, states: has ? prev.states.filter((s) => s !== n.id) : [...prev.states, n.id] };
                })
              }
            >
              <polygon
                points={hexPoints(n.x, n.y, SIZE - 1.5)}
                fill={colorFor(n.t)}
                fillOpacity={selected ? 0.95 : 0.28}
                stroke={hover === n.id ? "#fff" : "rgba(255,255,255,0.18)"}
                strokeWidth={hover === n.id ? 1.8 : 1}
                filter={hover === n.id ? "url(#hexglow)" : undefined}
              />
              <text x={n.x} y={n.y + 1} textAnchor="middle" dominantBaseline="middle" className="select-none" fill={n.t > 0.55 ? "#062018" : "#e8eefc"} fontSize="9" fontWeight={700}>
                {n.id}
              </text>
            </g>
          );
        })}
      </svg>
      {active?.row ? (
        <div className="pointer-events-none absolute bottom-2 left-2 rounded-2xl border border-white/10 bg-black/55 px-3 py-2 text-xs backdrop-blur-md">
          <p className="font-semibold text-white">{active.name}</p>
          <p className="mt-1 text-white/60">
            {formatBRL(active.row.revenue)} · {formatInt(active.row.orders)} orders · {active.row.deliveryDays.toFixed(1)}d
          </p>
        </div>
      ) : (
        <p className="absolute bottom-2 left-2 text-[11px] text-white/35">Click a state to filter the whole dashboard</p>
      )}
    </div>
  );
}
