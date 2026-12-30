import { checkoutAction } from "@/app/actions";
import { PageIntro } from "@/components/ui";
import { productById, formatUsd } from "@/content/catalog";
import { getSessionUser } from "@/lib/auth";
import { stripeConfigured } from "@/lib/commerce";

export const metadata = { title: "Checkout" };

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
  const { product: productId } = await searchParams;
  const product = productById(productId || "essentials");
  const user = await getSessionUser();
  if (!product) return <main className="p-8">Unknown product.</main>;
  return (
    <main className="mx-auto max-w-lg px-4 pb-16">
      <PageIntro title="Checkout" lede="Live payments are disabled. This staging checkout uses a sandbox simulator. Card numbers are never stored." />
      <form action={checkoutAction} className="space-y-3 rounded-2xl border bg-white p-6">
        <input type="hidden" name="productId" value={product.id} />
        <p className="font-semibold text-navy">{product.title}</p>
        <p>{product.priceCents === 0 ? "Free" : formatUsd(product.priceCents)}</p>
        {!user ? <label className="block text-sm">Email<input required name="email" type="email" className="mt-1 w-full rounded-lg border px-3 py-2" /></label> : null}
        <label className="block text-sm">Coupon<input name="coupon" className="mt-1 w-full rounded-lg border px-3 py-2" placeholder="Optional" /></label>
        {product.id === "essentials" || product.id === "professional" ? (
          <label className="flex items-start gap-2 text-sm"><input type="checkbox" name="bump" value="toolkit" /> Add Business Toolkit for $49</label>
        ) : null}
        <p className="text-xs text-slate-500">{stripeConfigured() ? "Stripe test mode keys are present, but this form still uses the sandbox simulator unless a Stripe session route is enabled." : "Stripe keys are not set. The local sandbox simulator will complete the order."}</p>
        <button className="w-full rounded-lg bg-brand px-4 py-2 font-semibold text-white" type="submit">Continue to sandbox payment</button>
      </form>
    </main>
  );
}
