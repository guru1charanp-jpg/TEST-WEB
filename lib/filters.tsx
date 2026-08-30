"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { computeAnalytics, EMPTY_FILTERS, type FilterState } from "./analytics";
import { MONTHS } from "./constants";

type Ctx = {
  filters: FilterState;
  setFilters: (next: FilterState | ((prev: FilterState) => FilterState)) => void;
  reset: () => void;
  data: ReturnType<typeof computeAnalytics>;
};

const FilterContext = createContext<Ctx | null>(null);

export function FilterProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);
  const data = useMemo(() => computeAnalytics(filters), [filters]);
  const value = useMemo(
    () => ({
      filters,
      setFilters,
      reset: () => setFilters({ ...EMPTY_FILTERS, from: MONTHS[0], to: MONTHS[MONTHS.length - 1] }),
      data,
    }),
    [filters, data],
  );
  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>;
}

export function useDashboard() {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error("useDashboard must be used within FilterProvider");
  return ctx;
}
