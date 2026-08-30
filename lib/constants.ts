export const MONTHS = [
  "2016-09", "2016-10", "2016-11", "2016-12",
  "2017-01", "2017-02", "2017-03", "2017-04", "2017-05", "2017-06",
  "2017-07", "2017-08", "2017-09", "2017-10", "2017-11", "2017-12",
  "2018-01", "2018-02", "2018-03", "2018-04", "2018-05", "2018-06",
  "2018-07", "2018-08",
] as const;

export const STATES = [
  { id: "SP", name: "São Paulo", region: "Southeast" },
  { id: "RJ", name: "Rio de Janeiro", region: "Southeast" },
  { id: "MG", name: "Minas Gerais", region: "Southeast" },
  { id: "RS", name: "Rio Grande do Sul", region: "South" },
  { id: "PR", name: "Paraná", region: "South" },
  { id: "SC", name: "Santa Catarina", region: "South" },
  { id: "BA", name: "Bahia", region: "Northeast" },
  { id: "DF", name: "Distrito Federal", region: "Midwest" },
  { id: "GO", name: "Goiás", region: "Midwest" },
  { id: "ES", name: "Espírito Santo", region: "Southeast" },
  { id: "PE", name: "Pernambuco", region: "Northeast" },
  { id: "CE", name: "Ceará", region: "Northeast" },
  { id: "PA", name: "Pará", region: "North" },
  { id: "MT", name: "Mato Grosso", region: "Midwest" },
  { id: "MS", name: "Mato Grosso do Sul", region: "Midwest" },
  { id: "MA", name: "Maranhão", region: "Northeast" },
  { id: "PB", name: "Paraíba", region: "Northeast" },
  { id: "RN", name: "Rio Grande do Norte", region: "Northeast" },
  { id: "PI", name: "Piauí", region: "Northeast" },
  { id: "AL", name: "Alagoas", region: "Northeast" },
  { id: "SE", name: "Sergipe", region: "Northeast" },
  { id: "TO", name: "Tocantins", region: "North" },
  { id: "RO", name: "Rondônia", region: "North" },
  { id: "AM", name: "Amazonas", region: "North" },
  { id: "AC", name: "Acre", region: "North" },
  { id: "AP", name: "Amapá", region: "North" },
  { id: "RR", name: "Roraima", region: "North" },
] as const;

export const STATE_WEIGHT: Record<string, number> = {
  SP: 0.42, RJ: 0.128, MG: 0.116, RS: 0.055, PR: 0.05, SC: 0.037,
  BA: 0.034, DF: 0.022, GO: 0.02, ES: 0.02, PE: 0.017, CE: 0.014,
  PA: 0.01, MT: 0.009, MS: 0.008, MA: 0.007, PB: 0.006, RN: 0.0055,
  PI: 0.005, AL: 0.004, SE: 0.0032, TO: 0.0028, RO: 0.0022, AM: 0.002,
  AC: 0.0012, AP: 0.001, RR: 0.0008,
};

export const CATEGORIES = [
  { id: "bed_bath_table", label: "Bed, Bath & Table" },
  { id: "health_beauty", label: "Health & Beauty" },
  { id: "sports_leisure", label: "Sports & Leisure" },
  { id: "furniture_decor", label: "Furniture & Decor" },
  { id: "computers_accessories", label: "Computers & Accessories" },
  { id: "housewares", label: "Housewares" },
  { id: "watches_gifts", label: "Watches & Gifts" },
  { id: "telephony", label: "Telephony" },
  { id: "auto", label: "Auto" },
  { id: "toys", label: "Toys" },
  { id: "cool_stuff", label: "Cool Stuff" },
  { id: "garden_tools", label: "Garden Tools" },
  { id: "perfumery", label: "Perfumery" },
  { id: "baby", label: "Baby" },
  { id: "electronics", label: "Electronics" },
] as const;

export const CATEGORY_WEIGHT: Record<string, number> = {
  bed_bath_table: 0.112, health_beauty: 0.108, sports_leisure: 0.096,
  furniture_decor: 0.09, computers_accessories: 0.086, housewares: 0.078,
  watches_gifts: 0.07, telephony: 0.058, auto: 0.052, toys: 0.048,
  cool_stuff: 0.046, garden_tools: 0.044, perfumery: 0.04, baby: 0.038,
  electronics: 0.034,
};

export const PAYMENTS = [
  { id: "credit_card", label: "Credit card", weight: 0.739 },
  { id: "boleto", label: "Boleto", weight: 0.194 },
  { id: "voucher", label: "Voucher", weight: 0.053 },
  { id: "debit_card", label: "Debit card", weight: 0.014 },
] as const;

export const HEX_LAYOUT: Record<string, { q: number; r: number }> = {
  RR: { q: 3, r: 0 },
  AP: { q: 5, r: 0 },
  AM: { q: 2, r: 1 },
  PA: { q: 4, r: 1 },
  AC: { q: 1, r: 2 },
  RO: { q: 2, r: 2 },
  MT: { q: 3, r: 2 },
  TO: { q: 4, r: 2 },
  MA: { q: 5, r: 2 },
  CE: { q: 6, r: 2 },
  RN: { q: 7, r: 2 },
  MS: { q: 3, r: 3 },
  GO: { q: 4, r: 3 },
  DF: { q: 5, r: 3 },
  PI: { q: 6, r: 3 },
  PB: { q: 7, r: 3 },
  PE: { q: 8, r: 3 },
  PR: { q: 3, r: 4 },
  MG: { q: 4, r: 4 },
  BA: { q: 5, r: 4 },
  SE: { q: 6, r: 4 },
  AL: { q: 7, r: 4 },
  SC: { q: 3, r: 5 },
  SP: { q: 4, r: 5 },
  RJ: { q: 5, r: 5 },
  ES: { q: 6, r: 5 },
  RS: { q: 3, r: 6 },
};

export const TARGETS = {
  revenue: 13_548_212,
  orders: 99_441,
  customers: 96_096,
  aov: 136.3,
  deliveryDays: 12.5,
};
