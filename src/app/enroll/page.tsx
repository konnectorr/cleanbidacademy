import { ButtonLink, PageIntro } from "@/components/ui";
export const metadata = { title: "Enroll" };
export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-16">
      <PageIntro title="Enroll" lede="Choose a track. Paid checkout is sandbox-only in this build." />
      <div className="flex flex-wrap gap-3">
        <ButtonLink href="/courses/starter">Free Starter</ButtonLink>
        <ButtonLink href="/checkout?product=essentials">Essentials · $197</ButtonLink>
        <ButtonLink href="/checkout?product=professional">Professional · $397</ButtonLink>
      </div>
    </main>
  );
}
