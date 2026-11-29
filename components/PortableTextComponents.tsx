import Image from "next/image";
import { PortableTextComponents as PortableTextComponentsType } from "@portabletext/react";
import { urlForImage } from "@/sanity/lib/image";

export const portableTextComponents: PortableTextComponentsType = {
  types: {
    image: ({ value }) => {
      const imageUrl = urlForImage(value);
      if (!imageUrl) return null;

      return (
        <figure className="my-8">
          <Image
            src={imageUrl.url()}
            alt={value.alt || ""}
            width={800}
            height={600}
            className="w-full rounded-lg"
          />
          {value.alt && (
            <figcaption className="mt-2 text-center text-sm text-muted">
              {value.alt}
            </figcaption>
          )}
        </figure>
      );
    },
    code: ({ value }) => {
      return (
        <pre className="my-6 overflow-x-auto rounded-lg bg-muted p-4">
          <code className="text-sm">{value.code}</code>
        </pre>
      );
    },
  },
  block: {
    h1: ({ children }) => (
      <h1 className="mb-6 mt-8 font-heading text-[32px] font-bold">{children}</h1>
    ),
    h2: ({ children }) => (
      <h2 className="mb-4 mt-8 font-heading text-[28px] font-bold">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="mb-3 mt-6 font-heading text-[24px] font-bold">{children}</h3>
    ),
    normal: ({ children }) => <p className="mb-4 leading-[1.8]">{children}</p>,
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-4 border-muted pl-4 italic">
        {children}
      </blockquote>
    ),
  },
  marks: {
    link: ({ children, value }) => {
      const rel = !value.href.startsWith("/")
        ? "noopener noreferrer"
        : undefined;
      return (
        <a
          href={value.href}
          rel={rel}
          target={value.blank ? "_blank" : undefined}
          className="underline hover:no-underline"
        >
          {children}
        </a>
      );
    },
    strong: ({ children }) => <strong className="font-bold">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    code: ({ children }) => (
      <code className="rounded bg-muted px-1.5 py-0.5 text-sm">{children}</code>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mb-4 ml-6 list-disc space-y-2">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="mb-4 ml-6 list-decimal space-y-2">{children}</ol>
    ),
  },
};
