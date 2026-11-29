import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "About",
  description: `Kyle Extrem builds media and software in ${siteConfig.location}.`,
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-[650px] px-6 py-16 md:py-24">
      <header className="mb-16">
        <Link href="/" className="mb-6 inline-block text-[15px] text-tertiary underline decoration-1 underline-offset-4">
          ← Kyle Extrem
        </Link>
        <h1 className="mb-3 text-[32px] font-medium leading-tight tracking-tight">
          About
        </h1>
      </header>

      <section className="space-y-6 text-[17px] leading-relaxed">
        <p>
          I'm Kyle Extrem. I live in {siteConfig.location}.
        </p>

        <p>
          I run Digest Media: Newcastle Digest, Testimo and Digest Studio.
        </p>

        <p>
          Newcastle Digest started in {siteConfig.stats.digestStartYear}. It's
          a free weekly newsletter on Newcastle life, food and events. It goes
          out every Wednesday to {siteConfig.stats.digestSubscribers.toLocaleString()}{" "}
          subscribers.
        </p>

        <p>
          Testimo helps Australian small businesses collect Google reviews,
          testimonials and referrals from one link after a job.
        </p>

        <p>
          Digest Studio does websites, local SEO and campaigns for Newcastle
          businesses.
        </p>

        <p>
          I build with {siteConfig.tools.join(", ")}.
        </p>

        <p>
          I write about building media, software and AI, and about deciding
          what's worth building.
        </p>
      </section>

      <footer className="mt-16 border-t border-border pt-8 text-[15px] text-tertiary">
        <a
          href={siteConfig.social.x}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-1 underline-offset-4"
        >
          X
        </a>
        {" · "}
        <a
          href={`mailto:${siteConfig.author.email}`}
          className="underline decoration-1 underline-offset-4"
        >
          Email
        </a>
      </footer>
    </main>
  );
}
