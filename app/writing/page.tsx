import type { Metadata } from "next";
import Link from "next/link";
import { BeehiivEmbed } from "@/components/BeehiivEmbed";
import { getAllPosts } from "@/sanity/lib/api";

export const metadata: Metadata = {
  title: "The Working File",
  description:
    "The Working File is Kyle Extrem's newsletter about local media, newsletters, travel and Newcastle.",
};

// Revalidate every 60 seconds (time-based ISR)
export const revalidate = 60;

export default async function WritingPage() {
  const posts = await getAllPosts();

  return (
    <main className="mx-auto max-w-content px-6 pb-16 pt-12 md:px-0 md:pt-12">
      <h1 className="mb-8 font-heading text-[32px] font-bold">The Working File</h1>
      <p className="mb-8 text-[18px] leading-[1.8]">
        Notes on local media, newsletters, travel and Newcastle. I post when I have
        something to say.
      </p>

      <BeehiivEmbed />

      {posts.length > 0 ? (
        <>
          <h2 className="mb-4 mt-12 font-heading text-[24px] font-bold">Posts</h2>
          <ul className="list-none space-y-3 p-0">
            {posts.map((post) => (
              <li key={post._id}>
                <Link
                  href={`/writing/${post.slug.current}`}
                  className="block no-underline hover:underline"
                >
                  <span className="font-medium">{post.title}</span>
                  <span className="text-muted">
                    {" "}
                    ·{" "}
                    {new Date(post.publishedAt).toLocaleDateString("en-AU", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </main>
  );
}
