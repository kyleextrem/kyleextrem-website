import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "Work",
  description: "Kyle Extrem runs Digest Media: Newcastle Digest, Testimo and Digest Studio.",
};

export default function WorkPage() {
  return (
    <main className="mx-auto max-w-[650px] px-6 py-16 md:py-24">
      <header className="mb-16">
        <Link href="/" className="mb-6 inline-block text-[15px] text-tertiary underline decoration-1 underline-offset-4">
          ← Kyle Extrem
        </Link>
        <h1 className="mb-3 text-[32px] font-medium leading-tight tracking-tight">
          Work
        </h1>
      </header>

      <section className="mb-16 space-y-6 text-[17px] leading-relaxed">
        <p>
          I run Digest Media: three businesses in Newcastle, Australia. Started in {siteConfig.stats.digestStartYear}.
        </p>
      </section>

      <section className="space-y-12">
        {siteConfig.projects.map((project) => (
          <div key={project.name}>
            <h2 className="mb-2 text-[20px] font-medium">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-1 underline-offset-4"
              >
                {project.name}
              </a>
            </h2>
            {"metric" in project && project.metric && (
              <p className="mb-3 text-[15px] text-tertiary">
                {"subscribers" in project.metric
                  ? `${project.metric.subscribers.toLocaleString()} subscribers · ${project.metric.openRate}% open rate (last 4 weeks)`
                  : project.metric.price}
              </p>
            )}
            <p className="text-[17px] leading-relaxed text-secondary">
              {project.description}
            </p>
          </div>
        ))}
      </section>

      <footer className="mt-16 border-t border-border pt-8 text-[15px] text-tertiary">
        <Link href="/" className="underline decoration-1 underline-offset-4">
          ← Home
        </Link>
      </footer>
    </main>
  );
}
