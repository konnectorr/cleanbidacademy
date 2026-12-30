import Link from "next/link";
import { leadAction } from "@/app/actions";
import { ButtonLink, Card } from "@/components/ui";
import { PRODUCTS, formatUsd } from "@/content/catalog";
import { MODULES } from "@/content/modules";

export default function HomePage() {
  return (
    <main>
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">Learn the business behind the clean</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy sm:text-5xl">
              Start a cleaning business. Win better contracts. Build something profitable.
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              From your first customer to your first commercial contract. Written lessons, working calculators, and a certificate of completion you can verify.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/courses/starter">Start free</ButtonLink>
              <ButtonLink href="/course-quiz" variant="ghost">Take the 60-second quiz</ButtonLink>
            </div>
          </div>
          <Card>
            <p className="font-display text-lg font-semibold text-navy">What you can do here</p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
              <li>Read a structured course instead of piecing advice together from scattered posts.</li>
              <li>Price work from cost, not from a guess.</li>
              <li>Practice a commercial bid with markup and margin shown separately.</li>
              <li>Verify a certificate by ID. No public directory of students.</li>
            </ul>
          </Card>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-10 sm:grid-cols-3">
        {[
          ["Written and self-paced", "Lessons are readings with worked examples, assignments, and knowledge checks."],
          ["Tools stay usable", "Calculators work without an email gate. Saving results is optional."],
          ["Honest proof", "We do not publish invented reviews, pass rates, or income claims."],
        ].map(([title, body]) => (
          <Card key={title}>
            <h2 className="font-semibold text-navy">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
          </Card>
        ))}
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-navy">Where cleaning businesses usually stall</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              "Buying equipment before the first paid job is defined.",
              "Quoting a price that does not cover labor, supplies, and unpaid admin time.",
              "Relying on word of mouth with no follow-up system.",
              "Treating a commercial walkthrough like a residential quote.",
            ].map((item) => (
              <p key={item} className="rounded-xl border border-slate-200 bg-soft px-4 py-3 text-slate-700">{item}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-bold text-navy">A practical path, not a hype funnel</h2>
        <p className="mt-4 max-w-3xl text-slate-600">
          CleanBid is a written school and toolset. You learn how to set up, price, sell, operate, and — in the Professional track — estimate commercial and bid work. Completion does not guarantee clients or contracts.
        </p>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-navy">Outcomes the course is built to support</h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {["A written startup budget", "A price floor for your own jobs", "A first-client launch checklist", "A commercial bid worksheet"].map((item) => (
              <li key={item} className="rounded-xl bg-soft px-4 py-3">{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <Card className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold text-navy">Not sure which course fits?</h2>
            <p className="mt-2 text-slate-600">The quiz scores Starter, Essentials, and Professional with the rules shown on the results screen.</p>
          </div>
          <ButtonLink href="/course-quiz">Open the quiz</ButtonLink>
        </Card>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-navy">Featured courses</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {PRODUCTS.filter((p) => ["starter", "essentials", "professional"].includes(p.id)).map((product) => (
              <Card key={product.id}>
                <h3 className="text-xl font-semibold text-navy">{product.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{product.summary}</p>
                <p className="mt-4 font-semibold">{product.priceCents === 0 ? "Free" : formatUsd(product.priceCents)}</p>
                <div className="mt-4"><ButtonLink href={`/courses/${product.slug}`}>View course</ButtonLink></div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-bold text-navy">Compare the tracks</h2>
        <p className="mt-3 text-slate-600">Essentials covers modules 01–08. Professional adds modules 09–16.</p>
        <div className="mt-6"><ButtonLink href="/compare-courses" variant="ghost">See the comparison</ButtonLink></div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-navy">Certificate of completion</h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            The optional exam is open book: 100 marks, 70 to pass, two retries after the first sitting. Written answers are graded by an instructor. A certificate is issued only after grading is complete. It is not a license.
          </p>
          <div className="mt-6 flex gap-3">
            <ButtonLink href="/certification">Certification details</ButtonLink>
            <ButtonLink href="/verify" variant="ghost">Verify a certificate</ButtonLink>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-bold text-navy">Sample lesson preview</h2>
        <Card className="mt-6">
          <p className="text-sm font-semibold text-brand">Starter · free</p>
          <h3 className="mt-2 text-xl font-semibold text-navy">Decide whether the work fits before you spend</h3>
          <p className="mt-3 text-slate-600">The free track starts with fit, first-month costs, and a rule against buying a van of equipment before you have a priced offer.</p>
          <div className="mt-4"><ButtonLink href="/free-course">Open the free course</ButtonLink></div>
        </Card>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-navy">Tools you can use today</h2>
          <p className="mt-3 text-slate-600">Including the commercial bid calculator: labor hours, cost per visit, monthly cost, recommended bid, annual value, break-even, and operating profit.</p>
          <div className="mt-6"><ButtonLink href="/tools/commercial-bid-calculator">Try the bid calculator</ButtonLink></div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-bold text-navy">Resources and curriculum</h2>
        <p className="mt-3 text-slate-600">{MODULES.length} modules, from a free starter through scaling past owner-operator work.</p>
        <div className="mt-6 flex gap-3">
          <ButtonLink href="/resources" variant="ghost">Browse resources</ButtonLink>
          <ButtonLink href="/blog" variant="ghost">Read the blog</ButtonLink>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold text-navy">Questions</h2>
          <div className="mt-6 space-y-4 text-slate-700">
            <p><strong>Is this a government certification?</strong> No. CleanBid issues a certificate of completion only.</p>
            <p><strong>Do I need to pay to use the calculators?</strong> No.</p>
            <p><strong>Are payments live?</strong> Not in this staging build. Checkout uses a sandbox simulator.</p>
          </div>
          <div className="mt-6"><Link href="/faq" className="font-semibold text-brand">Read the full FAQ</Link></div>
        </div>
      </section>

      <section className="mx-auto max-w-xl px-4 py-14">
        <h2 className="text-3xl font-bold text-navy">Get a practical note</h2>
        <p className="mt-3 text-slate-600">Optional. We only send marketing email if you consent.</p>
        <form action={leadAction} className="mt-6 space-y-3">
          <input type="hidden" name="source" value="homepage" />
          <label className="block text-sm font-medium">Name<input name="name" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" /></label>
          <label className="block text-sm font-medium">Email<input required type="email" name="email" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" /></label>
          <label className="flex items-start gap-2 text-sm"><input type="checkbox" name="consent" className="mt-1" /> I agree to receive CleanBid email. I can unsubscribe later.</label>
          <button className="rounded-lg bg-brand px-4 py-2 font-semibold text-white" type="submit">Save my email</button>
        </form>
      </section>
    </main>
  );
}
