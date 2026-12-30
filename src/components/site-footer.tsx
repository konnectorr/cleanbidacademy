import Link from "next/link";

const COLS = [
  {
    title: "Learn",
    links: [
      ["/courses", "Courses"],
      ["/courses/starter", "Free Starter"],
      ["/compare-courses", "Compare courses"],
      ["/certification", "Certification"],
      ["/verify", "Verify a certificate"],
    ],
  },
  {
    title: "Tools",
    links: [
      ["/tools", "All tools"],
      ["/tools/commercial-bid-calculator", "Commercial bid calculator"],
      ["/tools/cleaning-price-calculator", "Price calculator"],
      ["/resources", "Resource library"],
      ["/glossary", "Glossary"],
    ],
  },
  {
    title: "Company",
    links: [
      ["/about", "About"],
      ["/reviews", "Reviews"],
      ["/updates", "Updates"],
      ["/faq", "FAQ"],
      ["/contact", "Contact"],
      ["/financial-assistance", "Financial assistance"],
      ["/scholarship", "Scholarship"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["/privacy-policy", "Privacy"],
      ["/terms-and-conditions", "Terms"],
      ["/refund-policy", "Refunds"],
      ["/cookie-policy", "Cookies"],
      ["/disclaimer", "Disclaimer"],
      ["/accessibility", "Accessibility"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-navy text-slate-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {COLS.map((col) => (
          <div key={col.title}>
            <p className="font-display font-semibold text-white">{col.title}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {col.links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-slate-300">
        CleanBid teaches business skills for cleaning companies. Course completion does not guarantee clients, contracts, or income.
      </div>
    </footer>
  );
}
