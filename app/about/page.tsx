import type { Metadata } from "next";
import Image from "next/image";
import { SocialLinks } from "@/components/SocialLinks";
import { siteConfig } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Kyle Extrem lives in Newcastle, NSW. He runs Newcastle Digest, Testimo and Digest Studio.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-content px-6 pb-16 pt-12 md:px-0 md:pt-12">
      <h1 className="mb-8 font-heading text-[32px] font-bold">About</h1>

      <div className="mb-8">
        <p className="text-sm text-muted italic">[PHOTO: Kyle, portrait. KYLE TO SUPPLY]</p>
      </div>

      <div className="space-y-4 text-[18px] leading-[1.8]">
        <p>
          I&apos;m Kyle Extrem. I live in Newcastle, NSW.{" "}
          <span className="text-muted">
            [KYLE TO CONFIRM: grew up here, or moved here in YEAR]
          </span>
        </p>
        <p>
          I started Newcastle Digest in August 2024{" "}
          <span className="text-muted">[KYLE TO CONFIRM]</span> because there wasn&apos;t
          a local newsletter I wanted to read. It goes out every Wednesday to{" "}
          {siteConfig.stats.digestSubscribers} subscribers.
        </p>
        <p>
          I built Testimo to help Australian small businesses get Google reviews,
          photos, testimonials and referrals after a job.{" "}
          <span className="text-muted">
            [KYLE TO CONFIRM: one line on why you built it]
          </span>
        </p>
        <p>
          Digest Studio grew out of both. Newcastle businesses asked for help with the
          same work I was doing for my own businesses. It&apos;s me, working directly
          with each client.
        </p>
        <p>I write The Working File about what I learn running all three.</p>
        <p>I take photos on a Sony A6700.</p>
      </div>

      <SocialLinks variant="text" className="mt-8" />
    </main>
  );
}
