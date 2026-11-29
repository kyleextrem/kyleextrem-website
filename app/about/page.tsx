import type { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "About",
  description: `Kyle Extrem builds media and software in ${siteConfig.location}.`,
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-[650px] px-6 py-16 md:py-20">
      <h1 className="mb-12 text-[28px] font-medium leading-tight tracking-tight">
        About
      </h1>

      <div className="space-y-5 text-[16px] leading-[1.7]">
        <p>
          I'm Kyle Extrem. I live in {siteConfig.location}.
        </p>

        <p>
          I started Newcastle Digest in {siteConfig.stats.digestStartYear}. It's
          a free weekly newsletter on Newcastle life, food and events. It has {siteConfig.stats.digestSubscribers.toLocaleString()}{" "}
          subscribers and a {siteConfig.stats.digestOpenRate}% open rate.
        </p>

        <p>
          I built Testimo to help Australian small businesses collect Google reviews,
          testimonials and referrals from one link after a job. It costs $
          {siteConfig.stats.testimoPricing} AUD per month.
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
      </div>

      <footer className="mt-16 border-t border-border pt-6 text-[14px] text-tertiary">
        <a
          href={siteConfig.social.x}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-1 underline-offset-4 hover:text-foreground"
        >
          @kyledigestmedia
        </a>
        {" · "}
        <a
          href={`mailto:${siteConfig.author.email}`}
          className="underline decoration-1 underline-offset-4 hover:text-foreground"
        >
          Email
        </a>
      </footer>
    </main>
  );
}
