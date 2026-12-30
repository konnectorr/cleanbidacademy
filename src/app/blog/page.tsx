import Link from "next/link";
import { PageIntro } from "@/components/ui";
import { ensureReady, sql } from "@/lib/db";

export const metadata = { title: "Blog" };

export default async function BlogPage() {
  await ensureReady();
  const posts = await sql<{ slug: string; title: string; excerpt: string }>("select slug, title, excerpt from blog_posts where published = true order by published_at desc");
  return (
    <main>
      <PageIntro title="CleanBid journal" lede="Practical articles for cleaning-business owners. No invented case studies." />
      <div className="mx-auto grid max-w-4xl gap-4 px-4 pb-16">
        {posts.map((post) => (
          <article key={post.slug} className="rounded-2xl border bg-white p-5">
            <h2 className="text-xl font-semibold text-navy"><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
            <p className="mt-2 text-sm text-slate-600">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
