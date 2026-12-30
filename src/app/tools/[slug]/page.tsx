import { notFound } from "next/navigation";
import {
  BidCalculator,
  EarningsCalculator,
  EmployeeCalculator,
  MarginCalculator,
  NameGenerator,
  PriceCalculator,
  QuoteGenerator,
  StartupCalculator,
  TimeEstimator,
} from "@/components/calculators";
import { PageIntro } from "@/components/ui";
import { TOOLS } from "@/lib/tools-catalog";

export function generateStaticParams() {
  return TOOLS.map((tool) => ({ slug: tool.slug }));
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = TOOLS.find((item) => item.slug === slug);
  if (!tool) notFound();
  return (
    <main className="mx-auto max-w-5xl px-4 pb-16">
      <PageIntro title={tool.title} lede={tool.summary} />
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        {slug === "cleaning-price-calculator" ? <PriceCalculator /> : null}
        {slug === "startup-cost-calculator" ? <StartupCalculator /> : null}
        {slug === "earnings-calculator" ? <EarningsCalculator /> : null}
        {slug === "business-name-generator" ? <NameGenerator /> : null}
        {slug === "commercial-bid-calculator" ? <BidCalculator /> : null}
        {slug === "quote-generator" ? <QuoteGenerator /> : null}
        {slug === "profit-margin-calculator" ? <MarginCalculator /> : null}
        {slug === "employee-cost-calculator" ? <EmployeeCalculator /> : null}
        {slug === "cleaning-time-estimator" ? <TimeEstimator /> : null}
      </div>
    </main>
  );
}
