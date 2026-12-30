export type ModuleMeta = {
  id: string;
  number: number;
  title: string;
  summary: string;
  track: "starter" | "essentials" | "professional";
};

export const MODULES: ModuleMeta[] = [
  { id: "s01", number: 0, title: "Starter: Decide and prepare", summary: "A free orientation before you spend money or take a first client.", track: "starter" },
  { id: "m01", number: 1, title: "Cleaning business foundations", summary: "Niches, residential versus commercial work, and a realistic startup picture.", track: "essentials" },
  { id: "m02", number: 2, title: "Setting up the business", summary: "Registration questions, banking, bookkeeping, and written policies.", track: "essentials" },
  { id: "m03", number: 3, title: "Pricing for profit", summary: "Cost floors, hourly and flat pricing, packages, and price conversations.", track: "essentials" },
  { id: "m04", number: 4, title: "Cleaning standards and quality", summary: "Methods, products, inspection, and specialty jobs without cutting corners.", track: "essentials" },
  { id: "m05", number: 5, title: "Client experience and retention", summary: "Onboarding, complaints, repeat work, and referrals you can actually earn.", track: "essentials" },
  { id: "m06", number: 6, title: "Getting your first clients", summary: "A launch week plan, listings, introductory offers, and outreach you can send.", track: "essentials" },
  { id: "m07", number: 7, title: "Marketing on a budget", summary: "A simple site, local listings, flyers, and partnerships that do not require ads.", track: "essentials" },
  { id: "m08", number: 8, title: "Systems and operations", summary: "Scheduling, checklists, invoicing, supplies, and a weekly operating rhythm.", track: "essentials" },
  { id: "m09", number: 9, title: "Hiring and leading a team", summary: "Employees versus contractors, vetting, training, and the real cost of labor.", track: "professional" },
  { id: "m10", number: 10, title: "Commercial service agreements", summary: "Scopes, frequencies, walkthroughs, and contracts for offices and facilities.", track: "professional" },
  { id: "m11", number: 11, title: "Finding work you can bid", summary: "How to read a solicitation, decide bid or no-bid, and avoid unwinnable work.", track: "professional" },
  { id: "m12", number: 12, title: "Estimating labor and production", summary: "Production rates, crew time, burden, and a bid that still leaves a margin.", track: "professional" },
  { id: "m13", number: 13, title: "Proposals and submission", summary: "Capability statements, past performance, and submitting exactly as instructed.", track: "professional" },
  { id: "m14", number: 14, title: "Contract startup and quality", summary: "The first 30 days on a new site: staffing, inspection, and communication.", track: "professional" },
  { id: "m15", number: 15, title: "Finance, cash flow, and growth", summary: "Job costing, reserves, owner pay, and knowing when a contract is worth keeping.", track: "professional" },
  { id: "m16", number: 16, title: "Scaling beyond owner-operator", summary: "Moving off the tools, supervision, and a weekly pipeline review.", track: "professional" },
];

export function modulesForCourse(courseId: string): ModuleMeta[] {
  if (courseId === "starter") return MODULES.filter((m) => m.track === "starter");
  if (courseId === "essentials") return MODULES.filter((m) => m.track === "starter" || m.track === "essentials");
  return MODULES;
}
