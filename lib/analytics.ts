import {
  CATEGORIES,
  CATEGORY_WEIGHT,
  MONTHS,
  PAYMENTS,
  STATE_WEIGHT,
  STATES,
  TARGETS,
} from "./constants";

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const MONTH_CURVE = [
  0.004, 0.012, 0.018, 0.016, 0.022, 0.028, 0.036, 0.034, 0.042, 0.04,
  0.048, 0.052, 0.05, 0.058, 0.078, 0.07, 0.082, 0.076, 0.08, 0.074,
  0.068, 0.06, 0.054, 0.026,
];

export type CubeRow = {
  month: string;
  state: string;
  category: string;
  revenue: number;
  orders: number;
  customers: number;
  freight: number;
  deliveryDays: number;
  delayed: number;
  canceled: number;
  reviewSum: number;
  reviews: number;
  weightKg: number;
};

export type SellerRow = {
  id: string;
  name: string;
  city: string;
  state: string;
  revenue: number;
  orders: number;
  delayRate: number;
  cancelRate: number;
  avgDelivery: number;
  rating: number;
};

export type FilterState = {
  from: string;
  to: string;
  states: string[];
  categories: string[];
  payments: string[];
};

function generateCube(): CubeRow[] {
  const rand = mulberry32(201809);
  const rows: CubeRow[] = [];

  for (let mi = 0; mi < MONTHS.length; mi++) {
    const month = MONTHS[mi];
    const mW = MONTH_CURVE[mi];
    for (const state of STATES) {
      const sW = STATE_WEIGHT[state.id];
      const north = state.region === "North" || state.region === "Northeast";
      for (const cat of CATEGORIES) {
        const cW = CATEGORY_WEIGHT[cat.id];
        const noise = 0.82 + rand() * 0.36;
        const share = mW * sW * cW * noise;
        const orders = share * TARGETS.orders;
        const aov = 95 + cW * 420 + rand() * 28;
        const revenue = orders * aov;
        const freightRatio = 0.08 + (north ? 0.06 : 0.02) + rand() * 0.03;
        const deliveryDays = 7.2 + (north ? 8.4 : 3.1) + rand() * 2.4;
        const delayedRate = 0.045 + (north ? 0.09 : 0.02) + rand() * 0.03;
        const cancelRate = 0.018 + rand() * 0.02;
        const reviews = orders * (0.86 + rand() * 0.1);
        const reviewAvg = 3.9 + rand() * 0.7 - delayedRate * 1.4;
        rows.push({
          month,
          state: state.id,
          category: cat.id,
          revenue,
          orders,
          customers: orders * (0.93 + rand() * 0.05),
          freight: revenue * freightRatio,
          deliveryDays,
          delayed: orders * delayedRate,
          canceled: orders * cancelRate,
          reviewSum: reviews * Math.min(5, Math.max(1, reviewAvg)),
          reviews,
          weightKg: orders * (0.4 + cW * 8 + rand() * 0.6),
        });
      }
    }
  }

  const totRev = rows.reduce((s, r) => s + r.revenue, 0);
  const totOrd = rows.reduce((s, r) => s + r.orders, 0);
  const rScale = TARGETS.revenue / totRev;
  const oScale = TARGETS.orders / totOrd;
  for (const row of rows) {
    row.revenue *= rScale;
    row.orders *= oScale;
    row.customers *= oScale;
    row.freight *= rScale;
    row.delayed *= oScale;
    row.canceled *= oScale;
    row.reviews *= oScale;
    row.reviewSum *= oScale;
    row.weightKg *= oScale;
  }
  return rows;
}

function generateSellers(): SellerRow[] {
  const rand = mulberry32(314159);
  const names = [
    "Aurora Market", "Costa & Co", "Norte Digital", "Casa Lume", "Pampas Store",
    "Atlântica Goods", "Cerrado Labs", "Rio Branco Shop", "Minas Prime", "Paulista Hub",
    "Bahia Craft", "Sul Express", "Verde Mar", "Iguaçu Imports", "Serra Azul",
    "Litoral Tech", "Carioca Home", "Planalto Mix", "Amazônia Pack", "Recife Bits",
    "Curitiba Home", "Floripa Wave", "Goiânia Mart", "Vitória Auto", "Campinas Gear",
  ];
  const cities: Record<string, string> = {
    SP: "São Paulo", RJ: "Rio de Janeiro", MG: "Belo Horizonte", RS: "Porto Alegre",
    PR: "Curitiba", SC: "Florianópolis", BA: "Salvador", DF: "Brasília", GO: "Goiânia",
    PE: "Recife", CE: "Fortaleza", ES: "Vitória",
  };
  const sellerStates = Object.keys(cities);
  return names.map((name, i) => {
    const state = sellerStates[i % sellerStates.length];
    const power = Math.pow(1 - i / names.length, 1.7);
    const orders = 180 + power * 4200 + rand() * 220;
    const delayRate = 0.04 + rand() * 0.14 + (["BA", "CE", "PE"].includes(state) ? 0.04 : 0);
    return {
      id: `S${String(i + 1).padStart(3, "0")}`,
      name,
      city: cities[state],
      state,
      revenue: orders * (110 + rand() * 90),
      orders,
      delayRate,
      cancelRate: 0.01 + rand() * 0.05,
      avgDelivery: 8 + delayRate * 40 + rand() * 3,
      rating: Math.max(3.4, 4.9 - delayRate * 4 + rand() * 0.2),
    };
  });
}

export const CUBE = generateCube();
export const SELLERS = generateSellers();

export const EMPTY_FILTERS: FilterState = {
  from: MONTHS[0],
  to: MONTHS[MONTHS.length - 1],
  states: [],
  categories: [],
  payments: [],
};

function inRange(month: string, from: string, to: string) {
  return month >= from && month <= to;
}

export type Analytics = ReturnType<typeof computeAnalytics>;

export function computeAnalytics(filters: FilterState) {
  const stateSet = filters.states.length ? new Set(filters.states) : null;
  const catSet = filters.categories.length ? new Set(filters.categories) : null;
  const paySet = filters.payments.length ? new Set(filters.payments) : null;

  const sliced = CUBE.filter((row) => {
    if (!inRange(row.month, filters.from, filters.to)) return false;
    if (stateSet && !stateSet.has(row.state)) return false;
    if (catSet && !catSet.has(row.category)) return false;
    return true;
  });

  const payScale = paySet
    ? PAYMENTS.filter((p) => paySet.has(p.id)).reduce((s, p) => s + p.weight, 0)
    : 1;

  const monthlyMap = new Map<string, { revenue: number; orders: number; freight: number; delayed: number; canceled: number }>();
  const stateMap = new Map<string, { revenue: number; orders: number; customers: number; freight: number; delivery: number; delayed: number; w: number }>();
  const catMap = new Map<string, { revenue: number; orders: number; freight: number; weightKg: number }>();

  let revenue = 0;
  let orders = 0;
  let customers = 0;
  let freight = 0;
  let delayed = 0;
  let canceled = 0;
  let deliveryW = 0;
  let reviewSum = 0;
  let reviews = 0;

  for (const row of sliced) {
    const r = row.revenue * payScale;
    const o = row.orders * payScale;
    revenue += r;
    orders += o;
    customers += row.customers * payScale;
    freight += row.freight * payScale;
    delayed += row.delayed * payScale;
    canceled += row.canceled * payScale;
    deliveryW += row.deliveryDays * o;
    reviewSum += row.reviewSum * payScale;
    reviews += row.reviews * payScale;

    const m = monthlyMap.get(row.month) ?? { revenue: 0, orders: 0, freight: 0, delayed: 0, canceled: 0 };
    m.revenue += r;
    m.orders += o;
    m.freight += row.freight * payScale;
    m.delayed += row.delayed * payScale;
    m.canceled += row.canceled * payScale;
    monthlyMap.set(row.month, m);

    const s = stateMap.get(row.state) ?? { revenue: 0, orders: 0, customers: 0, freight: 0, delivery: 0, delayed: 0, w: 0 };
    s.revenue += r;
    s.orders += o;
    s.customers += row.customers * payScale;
    s.freight += row.freight * payScale;
    s.delivery += row.deliveryDays * o;
    s.delayed += row.delayed * payScale;
    s.w += o;
    stateMap.set(row.state, s);

    const c = catMap.get(row.category) ?? { revenue: 0, orders: 0, freight: 0, weightKg: 0 };
    c.revenue += r;
    c.orders += o;
    c.freight += row.freight * payScale;
    c.weightKg += row.weightKg * payScale;
    catMap.set(row.category, c);
  }

  const monthly = MONTHS.filter((m) => inRange(m, filters.from, filters.to)).map((month) => {
    const v = monthlyMap.get(month) ?? { revenue: 0, orders: 0, freight: 0, delayed: 0, canceled: 0 };
    return { month, ...v, onTime: Math.max(0, v.orders - v.delayed - v.canceled) };
  });

  const mid = Math.floor(monthly.length / 2) || 1;
  const first = monthly.slice(0, mid).reduce((s, r) => s + r.revenue, 0);
  const second = monthly.slice(mid).reduce((s, r) => s + r.revenue, 0);
  const growth = first > 0 ? ((second - first) / first) * 100 : 0;

  const quarterMap = new Map<string, number>();
  for (const row of monthly) {
    const [y, m] = row.month.split("-").map(Number);
    const q = `Q${Math.ceil(m / 3)} ${y}`;
    quarterMap.set(q, (quarterMap.get(q) ?? 0) + row.revenue);
  }

  const catLabel = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]));

  const categories = [...catMap.entries()]
    .map(([id, v]) => ({ id, name: catLabel[id] ?? id, ...v }))
    .sort((a, b) => b.revenue - a.revenue);

  const states = [...stateMap.entries()]
    .map(([id, v]) => {
      const meta = STATES.find((s) => s.id === id)!;
      return {
        id,
        name: meta.name,
        region: meta.region,
        ...v,
        deliveryDays: v.w ? v.delivery / v.w : 0,
        delayRate: v.orders ? v.delayed / v.orders : 0,
      };
    })
    .sort((a, b) => b.revenue - a.revenue);

  const payMix = PAYMENTS.filter((p) => !paySet || paySet.has(p.id));
  const payTotal = payMix.reduce((s, p) => s + p.weight, 0) || 1;
  const payments = payMix.map((p) => ({
    id: p.id,
    name: p.label,
    revenue: revenue * (p.weight / payTotal),
    share: p.weight / payTotal,
    installments: p.id === "credit_card" ? 3.4 : p.id === "boleto" ? 1 : 1.2,
  }));

  const reviewDist = [
    { score: 5, share: 0.577 },
    { score: 4, share: 0.192 },
    { score: 3, share: 0.082 },
    { score: 2, share: 0.032 },
    { score: 1, share: 0.117 },
  ].map((r) => ({ score: r.score, count: reviews * r.share }));

  const sellers = SELLERS.filter((s) => !stateSet || stateSet.has(s.state))
    .map((s) => ({ ...s, revenue: s.revenue * payScale }))
    .sort((a, b) => b.revenue - a.revenue);

  const scatter = categories.slice(0, 12).flatMap((c, i) =>
    Array.from({ length: 6 }, (_, j) => ({
      category: c.name,
      price: 40 + i * 18 + j * 12 + (j % 3) * 9,
      freight: 8 + i * 2.1 + j * 1.4 + c.freight / Math.max(c.orders, 1) * 0.4,
      weight: 0.3 + i * 0.35 + j * 0.2,
    })),
  );

  const delivered = Math.max(0, orders - canceled);
  const onTime = Math.max(0, delivered - delayed);
  const avgDelivery = orders ? deliveryW / orders : 0;
  const aov = orders ? revenue / orders : 0;
  const reviewAvg = reviews ? reviewSum / reviews : 0;

  return {
    kpis: {
      revenue,
      orders,
      customers: Math.min(customers, orders),
      aov,
      deliveryDays: avgDelivery,
      growth,
      onTimeRate: delivered ? onTime / delivered : 0,
      delayRate: orders ? delayed / orders : 0,
      cancelRate: orders ? canceled / orders : 0,
      reviewAvg,
      freight,
    },
    monthly,
    quarterly: [...quarterMap.entries()].map(([quarter, value]) => ({ quarter, value })),
    status: [
      { name: "Delivered", value: onTime, fill: "#34d399" },
      { name: "Delayed", value: delayed, fill: "#fbbf24" },
      { name: "Canceled", value: canceled, fill: "#fb7185" },
    ],
    states,
    categories,
    payments,
    reviewDist,
    sellers,
    scatter,
    rfm: [
      { segment: "Champions", customers: customers * 0.08, revenue: revenue * 0.31, color: "#34d399" },
      { segment: "Loyal", customers: customers * 0.18, revenue: revenue * 0.27, color: "#22d3ee" },
      { segment: "Potential", customers: customers * 0.24, revenue: revenue * 0.22, color: "#818cf8" },
      { segment: "At risk", customers: customers * 0.21, revenue: revenue * 0.12, color: "#fbbf24" },
      { segment: "Hibernating", customers: customers * 0.29, revenue: revenue * 0.08, color: "#fb7185" },
    ],
    funnel: [
      { stage: "Purchased", value: orders },
      { stage: "Paid", value: orders * 0.97 },
      { stage: "Shipped", value: orders * 0.93 },
      { stage: "Delivered", value: delivered },
      { stage: "Reviewed", value: reviews },
    ],
    installments: [
      { n: "1x", share: 0.51 },
      { n: "2-3x", share: 0.22 },
      { n: "4-6x", share: 0.16 },
      { n: "7-12x", share: 0.11 },
    ],
  };
}
