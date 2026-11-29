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
    <main className="mx-auto max-w-[650px] px-6 py-16 md:py-20">
      <h1 className="mb-12 text-[28px] font-medium leading-tight tracking-tight">
        Writing
      </h1>

      <section>
        {posts.length === 0 ? (
          <p className="text-[14px] text-tertiary">Posts coming soon.</p>
        ) : (
          <div className="space-y-8">
            {posts.map((post) => (
              <article key={post._id}>
                <Link
                  href={`/writing/${post.slug.current}`}
                  className="group block"
                >
                  <h2 className="mb-1 text-[18px] font-medium leading-tight underline decoration-1 underline-offset-4 group-hover:decoration-2">
                    {post.title}
                  </h2>
                  <time className="text-[14px] text-tertiary">
                    {new Date(post.publishedAt).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </time>
                  {post.excerpt && (
                    <p className="mt-2 text-[16px] leading-[1.7] text-secondary">
                      {post.excerpt}
                    </p>
                  )}
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="mt-16 border-t border-border pt-6 text-[14px] text-tertiary">
        <a
          href="https://x.com/kyledigestmedia"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-1 underline-offset-4 hover:text-foreground"
        >
          @kyledigestmedia
        </a>
        {" · "}
        <a
          href="mailto:kyle@newcastledigest.com"
          className="underline decoration-1 underline-offset-4 hover:text-foreground"
        >
          Email
        </a>
      </footer>
    </main>
  );
}
