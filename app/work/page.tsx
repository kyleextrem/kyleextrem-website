import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "@/components/ExternalLink";
import { siteConfig } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "The three businesses Kyle Extrem runs in Newcastle, NSW: Newcastle Digest, Testimo and Digest Studio.",
};

export default function WorkPage() {
  return (
    <main className="mx-auto max-w-content px-6 pb-16 pt-12 md:px-0 md:pt-12">
      <h1 className="mb-8 font-heading text-[32px] font-bold">Work</h1>

      <div className="space-y-8 text-[18px] leading-[1.8]">
        <div>
          <h2 className="mb-3 font-heading text-[24px] font-bold">
            Newcastle Digest
          </h2>
          <p>
            Newcastle&apos;s independent weekly guide to events, food, live music,
            sport, culture and local stories. Free, every Wednesday.
          </p>
          <p className="text-[16px] text-muted">
            {siteConfig.stats.digestSubscribers} subscribers ·{" "}
            {siteConfig.stats.digestOpenRate} open rate (last 4 weeks)
          </p>
          <p className="mt-3 space-x-4">
            <ExternalLink
              href={siteConfig.links.newcastleDigest}
              className="no-underline hover:underline"
            >
              Visit newcastledigest.com →
            </ExternalLink>
            <ExternalLink
              href={siteConfig.links.newcastleDigestAdvertise}
              className="no-underline hover:underline"
            >
              Advertise in the Digest →
            </ExternalLink>
          </p>
        </div>

        <div>
          <h2 className="mb-3 font-heading text-[24px] font-bold">Testimo</h2>
          <p>
            Australian review software for service businesses. You send one link after
            each job to collect Google reviews, photos, testimonials and referrals.
          </p>
          <p className="mt-3">
            <ExternalLink
              href={siteConfig.links.testimo}
              className="no-underline hover:underline"
            >
              Visit testimo.com.au →
            </ExternalLink>
          </p>
        </div>

        <div>
          <h2 className="mb-3 font-heading text-[24px] font-bold">
            Digest Studio
          </h2>
          <p>
            A Newcastle marketing studio. It does websites, local SEO and content, and
            clients can advertise in Newcastle Digest. You work with me directly.
          </p>
          <p className="mt-3">
            <ExternalLink
              href={siteConfig.links.digestStudio}
              className="no-underline hover:underline"
            >
              Visit digeststudio.com.au →
            </ExternalLink>
          </p>
        </div>

        <div className="pt-4">
          <p>
            For marketing work, go to Digest Studio. For anything else,{" "}
            <Link href="/contact" className="underline hover:no-underline">
              contact me
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
