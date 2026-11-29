import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PortableText } from "@portabletext/react";
import { getPost, getAllPostSlugs } from "@/sanity/lib/api";
import { urlForImage } from "@/sanity/lib/image";
import { siteConfig } from "@/lib/config/site";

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

const portableTextComponents = {
  types: {
    image: ({ value }: any) => {
      const imageUrl = urlForImage(value);
      if (!imageUrl) return null;

      return (
        <figure className="my-8">
          <Image
            src={imageUrl.url()}
            alt={value.alt || ""}
            width={1200}
            height={675}
            className="w-full"
          />
          {value.alt && (
            <figcaption className="mt-2 text-center text-[15px] text-tertiary">
              {value.alt}
            </figcaption>
          )}
        </figure>
      );
    },
    code: ({ value }: any) => {
      return (
        <pre className="my-6 overflow-x-auto rounded bg-muted p-4">
          <code className="text-[14px]">{value.code}</code>
        </pre>
      );
    },
  },
  block: {
    h1: ({ children }: any) => (
      <h1 className="mb-6 mt-10 text-[28px] font-medium leading-tight tracking-tight">
        {children}
      </h1>
    ),
    h2: ({ children }: any) => (
      <h2 className="mb-4 mt-10 text-[24px] font-medium leading-tight tracking-tight">
        {children}
      </h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="mb-3 mt-8 text-[20px] font-medium leading-tight">
        {children}
      </h3>
    ),
    normal: ({ children }: any) => (
      <p className="mb-6 text-[17px] leading-relaxed">{children}</p>
    ),
    blockquote: ({ children }: any) => (
      <blockquote className="my-6 border-l-2 border-border pl-6 italic text-secondary">
        {children}
      </blockquote>
    ),
  },
  marks: {
    link: ({ children, value }: any) => {
      const rel = !value.href.startsWith("/")
        ? "noopener noreferrer"
        : undefined;
      return (
        <a
          href={value.href}
          rel={rel}
          target={value.blank ? "_blank" : undefined}
          className="underline decoration-1 underline-offset-4"
        >
          {children}
        </a>
      );
    },
    strong: ({ children }: any) => (
      <strong className="font-medium">{children}</strong>
    ),
    em: ({ children }: any) => <em className="italic">{children}</em>,
    code: ({ children }: any) => (
      <code className="rounded bg-muted px-1.5 py-0.5 text-[15px]">
        {children}
      </code>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="my-6 ml-6 list-disc space-y-2">{children}</ul>
    ),
    number: ({ children }: any) => (
      <ol className="my-6 ml-6 list-decimal space-y-2">{children}</ol>
    ),
  },
};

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
    <main className="mx-auto max-w-[650px] px-6 py-16 md:py-20">
      <article>
        <header className="mb-10">
          <h1 className="mb-4 text-[28px] font-medium leading-tight tracking-tight">
            {post.title}
          </h1>
          <time className="text-[14px] text-tertiary">
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </time>
        </header>

        {imageUrl && (
          <div className="mb-10">
            <Image
              src={imageUrl.url()}
              alt={post.mainImage?.alt || ""}
              width={1200}
              height={675}
              className="w-full"
            />
          </div>
        )}

        <div className="prose-custom">
          {post.body && (
            <PortableText value={post.body as any} components={portableTextComponents} />
          )}
        </div>
      </article>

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
