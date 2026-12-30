export type Product = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  priceCents: number;
  billing: "free" | "one_time" | "monthly";
};

export const PRODUCTS: Product[] = [
  {
    id: "starter",
    slug: "starter",
    title: "CleanBid Starter",
    summary: "A free written track for people deciding whether to start a cleaning business.",
    priceCents: 0,
    billing: "free",
  },
  {
    id: "essentials",
    slug: "essentials",
    title: "CleanBid Essentials",
    summary: "Modules 01–08: foundations, setup, pricing, quality, clients, marketing, and systems.",
    priceCents: 19700,
    billing: "one_time",
  },
  {
    id: "professional",
    slug: "professional",
    title: "CleanBid Professional",
    summary: "The full 16-module path, including hiring, commercial contracts, and bid pricing.",
    priceCents: 39700,
    billing: "one_time",
  },
  {
    id: "toolkit",
    slug: "toolkit",
    title: "Business Toolkit",
    summary: "Premium templates, checklists, and spreadsheets for operating the business.",
    priceCents: 4900,
    billing: "one_time",
  },
  {
    id: "pro-tools",
    slug: "pro-tools",
    title: "Pro Tools",
    summary: "Saved calculator results, branded quotes, and tool history.",
    priceCents: 1900,
    billing: "monthly",
  },
];

export function productById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id || p.slug === id);
}

export function formatUsd(cents: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
}
