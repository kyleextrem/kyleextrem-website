import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/sanity/lib/api";

export const metadata: Metadata = {
  title: "Writing",
  description: "Kyle Extrem writes about building media, software and AI.",
};

// Revalidate every 60 seconds (time-based ISR)
export const revalidate = 60;

export default async function WritingPage() {
  const posts = await getAllPosts();

  return (
    <main className="mx-auto max-w-[650px] px-6 py-16 md:py-24">
      <header className="mb-16">
        <Link href="/" className="mb-6 inline-block text-[15px] text-tertiary underline decoration-1 underline-offset-4">
          ← Kyle Extrem
        </Link>
        <h1 className="mb-3 text-[32px] font-medium leading-tight tracking-tight">
          Writing
        </h1>
        <p className="text-[17px] leading-relaxed text-secondary">
          Building media, software and AI. Deciding what's worth building.
        </p>
      </header>

      <section>
        {posts.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-[15px] text-tertiary">No posts yet.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {posts.map((post) => (
              <article key={post._id}>
                <Link
                  href={`/writing/${post.slug.current}`}
                  className="group block"
                >
                  <h2 className="mb-1 text-[20px] font-medium underline decoration-1 underline-offset-4 group-hover:decoration-2">
                    {post.title}
                  </h2>
                  <time className="text-[15px] text-tertiary">
                    {new Date(post.publishedAt).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </time>
                  {post.excerpt && (
                    <p className="mt-2 text-[17px] leading-relaxed text-secondary">
                      {post.excerpt}
                    </p>
                  )}
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="mt-16 border-t border-border pt-8 text-[15px] text-tertiary">
        <Link href="/" className="underline decoration-1 underline-offset-4">
          ← Home
        </Link>
      </footer>
    </main>
  );
}
