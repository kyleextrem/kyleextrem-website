import Link from "next/link";
import { compileMDX } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";
import { BeehiivEmbed } from "@/components/BeehiivEmbed";
import { formatPostDate } from "@/lib/format";
import { SectionHeading } from "@/components/SectionHeading";
import { getAllPostSlugs, getPostBySlug } from "@/lib/posts";

type PageProps = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  return { title: `${post.title} · Kyle Extrem` };
}

export default async function PostPage({ params }: PageProps) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const { content } = await compileMDX({
    source: post.content,
    options: { parseFrontmatter: false },
  });

  return (
    <main className="mx-auto max-w-content px-6 pb-16 pt-12 md:px-0 md:pt-12">
      <article>
        <h1 className="mb-8 font-heading text-[32px] font-bold">
          {post.title}
        </h1>
        <time dateTime={post.date} className="mb-8 block text-sm text-muted">
          {formatPostDate(post.date)}
        </time>

        <div className="space-y-4 [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-8 [&_h2]:font-heading [&_h2]:font-normal [&_h3]:mt-6 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-5">
          {content}
        </div>

        <section>
          <SectionHeading>Subscribe to The Working File</SectionHeading>
          <p className="mb-4 text-sm text-muted">
            New posts straight to your inbox
          </p>
          <BeehiivEmbed />
        </section>

        <p className="mt-12">
          <Link href="/writing" className="no-underline hover:underline">
            ← All posts
          </Link>
        </p>
      </article>
    </main>
  );
}
