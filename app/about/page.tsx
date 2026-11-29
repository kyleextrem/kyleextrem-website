import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-[660px] px-6 py-12 md:py-16">
      <h1 className="mb-10 text-[20px] font-medium">About</h1>

      {site.photoSrc && (
        <div className="mb-8">
          <Image
            src={site.photoSrc}
            alt={site.name}
            width={112}
            height={112}
            className="rounded-full object-cover object-[center_top]"
            style={{ borderRadius: "9999px" }}
          />
        </div>
      )}

      <div className="space-y-5 text-[17px] leading-[1.65]">
        <p>I'm {site.name}. I live in {site.location}.</p>

        <p>
          I started Newcastle Digest in {site.stats.startYear}. It's a free weekly newsletter on
          Newcastle life, food and events. It has {site.stats.subscribers.toLocaleString()}+
          subscribers and a {site.stats.openRate}% 4-week open rate ({site.stats.asOf}).
        </p>

        <p>
          I built Testimo (${site.projects.testimo.price} AUD/month) for Australian small
          businesses to collect Google reviews, testimonials and referrals from one link after a
          job.
        </p>

        <p>Digest Studio does websites, local SEO and campaigns for Newcastle businesses.</p>

        <p>I build with {site.tools.join(", ")}.</p>

        <p>
          I write about building media and software with AI, and deciding what's worth building.
        </p>
      </div>

      <div className="mt-10 border-t border-hairline pt-5">
        <p className="text-[15px] leading-relaxed">
          <a
            href={site.x.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-70"
          >
            @{site.x.handle}
          </a>
          {site.email && (
            <>
              {" · "}
              <a href={`mailto:${site.email}`} className="hover:opacity-70">
                {site.email}
              </a>
            </>
          )}
        </p>
      </div>
    </main>
  );
}
