import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Now",
};

export default function NowPage() {
  if (site.now.items.length === 0 || !site.now.updated) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-[660px] px-6 py-12 md:py-16">
      <h1 className="mb-10 text-[20px] font-medium">Now</h1>

      <p className="mb-6 text-[14px] text-muted">
        Updated {site.now.updated}, {site.location}
      </p>

      <div className="space-y-5 text-[17px] leading-[1.65]">
        {site.now.items.map((item, i) => (
          <p key={i}>{item}</p>
        ))}
      </div>
    </main>
  );
}
