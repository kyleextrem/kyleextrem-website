import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/sanity/lib/api";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Writing",
};

export const revalidate = 60;

export default async function WritingPage() {
  const posts = await getAllPosts();

  return (
    <main className="mx-auto max-w-[660px] px-6 py-12 md:py-16">
      <h1 className="mb-10 text-[20px] font-medium">Writing</h1>

      {posts.length > 0 ? (
        <div className="space-y-5">
          {posts.map((post) => (
            <article key={post._id}>
              <Link
                href={`/writing/${post.slug.current}`}
                className="group flex items-start justify-between gap-4"
              >
                <div>
                  <h2 className="mb-1 text-[16px] font-medium group-hover:opacity-70">
                    {post.title}
                  </h2>
                  {post.excerpt && (
                    <p className="text-[15px] leading-relaxed text-muted">{post.excerpt}</p>
                  )}
                </div>
                <time className="shrink-0 font-mono text-[13px] text-muted tabular-nums">
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </time>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div>
          <p className="mb-3 text-[14px] font-medium text-muted">I write about</p>
          <div className="mb-6 space-y-2">
            {site.writing.topics.map((topic, i) => (
              <p key={i} className="text-[15px] leading-relaxed">
                {topic}
              </p>
            ))}
          </div>
          <p className="text-[15px] leading-relaxed text-muted">
            Until the first post is up, I post on X at{" "}
            <a
              href={site.x.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:opacity-70"
            >
              @{site.x.handle} ↗
            </a>
          </p>
        </div>
      )}
    </main>
  );
}
