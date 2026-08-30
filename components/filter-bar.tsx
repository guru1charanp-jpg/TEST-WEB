"use client";

import { RotateCcw } from "lucide-react";
import { CATEGORIES, MONTHS, PAYMENTS, STATES } from "@/lib/constants";
import { useDashboard } from "@/lib/filters";
import { monthLabel } from "@/lib/format";

function Multi({
  label,
  options,
  selected,
  onChange,
}: {
  label: string;
  options: { id: string; label: string }[];
  selected: string[];
  onChange: (next: string[]) => void;
}) {
  return (
    <label className="flex min-w-[160px] flex-1 flex-col gap-1 text-[11px] uppercase tracking-[0.14em] text-white/40">
      {label}
      <select
        className="h-10 rounded-xl border border-white/10 bg-white/5 px-3 text-xs tracking-normal text-white outline-none ring-emerald-300/40 focus:ring-2"
        value={selected[0] ?? "ALL"}
        onChange={(e) => onChange(e.target.value === "ALL" ? [] : [e.target.value])}
      >
        <option value="ALL">All {label.toLowerCase()}</option>
        {options.map((o) => (
          <option key={o.id} value={o.id}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function FilterBar() {
  const { filters, setFilters, reset } = useDashboard();
  return (
    <div className="sticky top-0 z-30 border-b border-white/8 bg-[#070b14]/70 px-4 py-3 backdrop-blur-xl sm:px-6">
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex min-w-[140px] flex-col gap-1 text-[11px] uppercase tracking-[0.14em] text-white/40">
          From
          <select
            className="h-10 rounded-xl border border-white/10 bg-white/5 px-3 text-xs text-white outline-none ring-emerald-300/40 focus:ring-2"
            value={filters.from}
            onChange={(e) => setFilters({ ...filters, from: e.target.value })}
          >
            {MONTHS.map((m) => (
              <option key={m} value={m}>
                {monthLabel(m)}
              </option>
            ))}
          </select>
        </label>
        <label className="flex min-w-[140px] flex-col gap-1 text-[11px] uppercase tracking-[0.14em] text-white/40">
          To
          <select
            className="h-10 rounded-xl border border-white/10 bg-white/5 px-3 text-xs text-white outline-none ring-emerald-300/40 focus:ring-2"
            value={filters.to}
            onChange={(e) => setFilters({ ...filters, to: e.target.value })}
          >
            {MONTHS.map((m) => (
              <option key={m} value={m}>
                {monthLabel(m)}
              </option>
            ))}
          </select>
        </label>
        <Multi
          label="State"
          options={STATES.map((s) => ({ id: s.id, label: `${s.id} · ${s.name}` }))}
          selected={filters.states}
          onChange={(states) => setFilters({ ...filters, states })}
        />
        <Multi
          label="Category"
          options={CATEGORIES.map((c) => ({ id: c.id, label: c.label }))}
          selected={filters.categories}
          onChange={(categories) => setFilters({ ...filters, categories })}
        />
        <Multi
          label="Payment"
          options={PAYMENTS.map((p) => ({ id: p.id, label: p.label }))}
          selected={filters.payments}
          onChange={(payments) => setFilters({ ...filters, payments })}
        />
        <button
          type="button"
          onClick={reset}
          className="ml-auto inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 text-xs text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          <RotateCcw size={14} />
          Reset
        </button>
      </div>
    </div>
  );
}
