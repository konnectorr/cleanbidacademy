import { ButtonLink, Card, PageIntro } from "@/components/ui";
import { PRODUCTS, formatUsd } from "@/content/catalog";

export const metadata = { title: "Courses" };

export default function CoursesPage() {
  return (
    <main>
      <PageIntro title="Courses and tools" lede="Starter is free. Essentials and Professional are one-time purchases in this catalog. Toolkit and Pro Tools are optional." />
      <div className="mx-auto grid max-w-6xl gap-4 px-4 pb-16 md:grid-cols-2">
        {PRODUCTS.map((product) => (
          <Card key={product.id}>
            <h2 className="text-xl font-semibold text-navy">{product.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{product.summary}</p>
            <p className="mt-3 font-semibold">{product.priceCents === 0 ? "Free" : `${formatUsd(product.priceCents)}${product.billing === "monthly" ? "/mo" : ""}`}</p>
            <div className="mt-4">
              <ButtonLink href={product.id === "toolkit" || product.id === "pro-tools" ? `/checkout?product=${product.id}` : `/courses/${product.slug}`}>
                {product.priceCents === 0 ? "Open" : "View"}
              </ButtonLink>
            </div>
          </Card>
        ))}
      </div>
    </main>
  );
}
