import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PortableText } from "@portabletext/react";
import { getPost, getAllPostSlugs } from "@/sanity/lib/api";
import { urlForImage } from "@/sanity/lib/image";
import { portableTextComponents } from "@/components/PortableTextComponents";
import { BeehiivEmbed } from "@/components/BeehiivEmbed";
import { siteConfig } from "@/lib/config/site";
import { SectionHeading } from "@/components/SectionHeading";

// Allow dynamic post URLs not pre-generated at build time
export const dynamicParams = true;

// Revalidate every 60 seconds (time-based ISR)
export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt || "";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [siteConfig.author.name],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  const imageUrl =
    post.mainImage?.asset?._ref ? urlForImage(post.mainImage as any) : null;

  return (
    <main className="mx-auto max-w-content px-6 pb-16 pt-12 md:px-0 md:pt-12">
      <article>
        <header className="mb-8">
          <h1 className="mb-4 font-heading text-[32px] font-bold">
            {post.title}
          </h1>
          <p className="text-sm text-muted">
            {new Date(post.publishedAt).toLocaleDateString("en-AU", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </header>

        {imageUrl && (
          <div className="mb-8">
            <Image
              src={imageUrl.url()}
              alt={post.mainImage?.alt || ""}
              width={1200}
              height={630}
              className="w-full rounded-lg"
            />
          </div>
        )}

        <div className="space-y-4 text-[18px] [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-8 [&_h2]:font-heading [&_h2]:font-normal [&_h3]:mt-6 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-5">
          {post.body && (
            <PortableText value={post.body} components={portableTextComponents} />
          )}
        </div>

        <section className="mt-12">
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
