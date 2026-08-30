const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

const brlFull = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 2,
});

const compact = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

const integer = new Intl.NumberFormat("en-US");

export function formatBRL(value: number, precise = false) {
  return precise ? brlFull.format(value) : brl.format(value);
}

export function formatCompact(value: number) {
  return compact.format(value);
}

export function formatInt(value: number) {
  return integer.format(Math.round(value));
}

export function formatPct(value: number, digits = 1) {
  return `${value >= 0 ? "+" : ""}${value.toFixed(digits)}%`;
}

export function formatDays(value: number) {
  return `${value.toFixed(1)}d`;
}

export function monthLabel(month: string) {
  const [year, m] = month.split("-");
  const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${names[Number(m) - 1]} ${year.slice(2)}`;
}
