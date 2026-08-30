"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Boxes,
  Compass,
  LayoutDashboard,
  MapPinned,
  Store,
  Truck,
  Users,
} from "lucide-react";

const NAV = [
  { href: "/", label: "Executive", hint: "Revenue pulse", icon: LayoutDashboard },
  { href: "/customers", label: "Customers", hint: "RFM & payments", icon: Users },
  { href: "/products", label: "Products", hint: "Category mix", icon: Boxes },
  { href: "/sellers", label: "Sellers", hint: "Marketplace ops", icon: Store },
  { href: "/logistics", label: "Logistics", hint: "Fulfillment SLA", icon: Truck },
  { href: "/geo", label: "Geography", hint: "Brazil demand", icon: MapPinned },
];

export function Sidebar() {
  const path = usePathname();
  return (
    <aside className="relative hidden w-[272px] shrink-0 flex-col border-r border-white/8 bg-black/25 lg:flex">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(52,211,153,0.12),transparent_42%)]" />
      <div className="relative px-5 pb-4 pt-6">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-emerald-300 via-cyan-300 to-indigo-400 text-slate-950 shadow-[0_0_32px_rgba(52,211,153,0.35)]">
            <Compass size={20} />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-emerald-200/70">Olist 360°</p>
            <p className="font-semibold leading-tight text-white">Marketplace OS</p>
          </div>
        </div>
      </div>
      <nav className="relative flex-1 space-y-1 px-3">
        {NAV.map((item) => {
          const active = item.href === "/" ? path === "/" : path.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              prefetch
              className={`group flex items-center gap-3 rounded-2xl px-3 py-2.5 transition ${
                active
                  ? "bg-white/10 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
                  : "text-white/55 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className={`grid h-9 w-9 place-items-center rounded-xl ${active ? "bg-emerald-400/15 text-emerald-300" : "bg-white/5"}`}>
                <Icon size={16} />
              </span>
              <span>
                <span className="block text-sm font-medium">{item.label}</span>
                <span className="block text-[11px] text-white/35">{item.hint}</span>
              </span>
            </Link>
          );
        })}
      </nav>
      <div className="relative m-3 rounded-2xl border border-white/8 bg-white/5 p-4">
        <p className="text-[11px] uppercase tracking-[0.16em] text-white/40">Dataset</p>
        <p className="mt-1 text-sm text-white/80">Olist Brazilian e-commerce · 2016–2018</p>
        <p className="mt-2 text-[11px] text-white/35">Cube-aggregated · client filtered · chart-code-split</p>
      </div>
    </aside>
  );
}

export function MobileNav() {
  const path = usePathname();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex gap-1 border-t border-white/10 bg-[#070b14]/90 px-2 py-2 backdrop-blur-xl lg:hidden">
      {NAV.map((item) => {
        const active = item.href === "/" ? path === "/" : path.startsWith(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-1 flex-col items-center gap-1 rounded-xl py-1 text-[10px] ${active ? "text-emerald-300" : "text-white/45"}`}
          >
            <Icon size={16} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
