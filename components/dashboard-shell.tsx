"use client";

import type { ReactNode } from "react";
import { FilterProvider } from "@/lib/filters";
import { FilterBar } from "./filter-bar";
import { MobileNav, Sidebar } from "./sidebar";

export function DashboardShell({ children }: { children: ReactNode }) {
  return (
    <FilterProvider>
      <div className="app-shell flex min-h-screen">
        <div className="orb orb-a" />
        <div className="orb orb-b" />
        <div className="orb orb-c" />
        <div className="noise" />
        <Sidebar />
        <div className="relative flex min-w-0 flex-1 flex-col">
          <FilterBar />
          <main className="flex-1 px-4 pb-24 pt-6 sm:px-6 lg:pb-10">{children}</main>
        </div>
        <MobileNav />
      </div>
    </FilterProvider>
  );
}
