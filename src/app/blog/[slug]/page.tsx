import { notFound } from "next/navigation";
import { ensureReady, sql } from "@/lib/db";

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await ensureReady();
  const rows = await sql<{ title: string; body: string }>("select title, body from blog_posts where slug = $1 and published = true", [slug]);
  const post = rows[0];
  if (!post) notFound();
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-sm text-slate-500"><a href="/blog">Blog</a> / {post.title}</p>
      <h1 className="mt-3 text-4xl font-bold text-navy">{post.title}</h1>
      <article className="prose-clean mt-6 whitespace-pre-wrap">{post.body}</article>
    </main>
  );
}
