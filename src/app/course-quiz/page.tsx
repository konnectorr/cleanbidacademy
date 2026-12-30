import Link from "next/link";
import { quizAction } from "@/app/actions";
import { PageIntro } from "@/components/ui";

export const metadata = { title: "Course quiz" };

export default async function QuizPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams;
  const result = params.result;
  return (
    <main className="mx-auto max-w-2xl px-4 pb-16">
      <PageIntro title="60-second course quiz" lede="Four questions. The recommendation uses the scoring rules below. Nothing is hidden." />
      {result ? (
        <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-2xl font-bold text-navy">Recommended: {result}</h2>
          <p className="mt-2 text-sm text-slate-600">Scores — Starter {params.s}, Essentials {params.e}, Professional {params.p}. The highest score wins.</p>
          <Link className="mt-4 inline-block font-semibold text-brand" href={result === "starter" ? "/courses/starter" : `/courses/${result}`}>Open the recommended course</Link>
        </div>
      ) : null}
      <form action={quizAction} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
        <fieldset>
          <legend className="font-semibold">Where are you now?</legend>
          <label className="mt-2 block"><input type="radio" name="stage" value="idea" required /> Still deciding</label>
          <label className="block"><input type="radio" name="stage" value="starting" /> Setting up</label>
          <label className="block"><input type="radio" name="stage" value="operating" /> Already operating</label>
          <label className="block"><input type="radio" name="stage" value="commercial" /> Pursuing commercial or bid work</label>
        </fieldset>
        <fieldset>
          <legend className="font-semibold">What do you need most?</legend>
          <label className="mt-2 block"><input type="radio" name="goal" value="first-clients" required /> First clients</label>
          <label className="block"><input type="radio" name="goal" value="price-profit" /> Pricing for profit</label>
          <label className="block"><input type="radio" name="goal" value="systems" /> Systems</label>
          <label className="block"><input type="radio" name="goal" value="contracts" /> Contracts and bids</label>
        </fieldset>
        <fieldset>
          <legend className="font-semibold">How much time can you give this?</legend>
          <label className="mt-2 block"><input type="radio" name="time" value="evenings" required /> Evenings</label>
          <label className="block"><input type="radio" name="time" value="part-time" /> Part time</label>
          <label className="block"><input type="radio" name="time" value="full-time" /> Full time</label>
        </fieldset>
        <fieldset>
          <legend className="font-semibold">What budget feels realistic?</legend>
          <label className="mt-2 block"><input type="radio" name="budget" value="free" required /> Free only</label>
          <label className="block"><input type="radio" name="budget" value="under-250" /> Under $250</label>
          <label className="block"><input type="radio" name="budget" value="invest" /> Ready to invest in the full path</label>
        </fieldset>
        <label className="block text-sm">Optional email<input name="email" type="email" className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
        <label className="flex items-start gap-2 text-sm"><input type="checkbox" name="consent" className="mt-1" /> Save my result and email me. I consent to that email.</label>
        <button className="rounded-lg bg-brand px-4 py-2 font-semibold text-white" type="submit">See my recommendation</button>
      </form>
      <div className="mt-6 text-sm leading-6 text-slate-600">
        <p>Scoring: idea and free budget raise Starter. Setting up, first clients, and pricing raise Essentials. Commercial stage and contract goals raise Professional. The highest total is recommended.</p>
      </div>
    </main>
  );
}
