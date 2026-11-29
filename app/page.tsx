import Image from "next/image";
import Link from "next/link";
import { getAllPosts } from "@/sanity/lib/api";
import { site } from "@/lib/site";
import { NewcastleTime } from "@/components/NewcastleTime";

export default async function HomePage() {
  const recentPosts = (await getAllPosts()).slice(0, 5);
  const showNow = site.now.items.length > 0 && site.now.updated;

  return (
    <main className="mx-auto max-w-[660px] px-6 py-12 md:py-16">
      {/* Intro */}
      <section className="mb-12">
        <div className="mb-6 flex items-start gap-4">
          {site.photoSrc && (
            <Image
              src={site.photoSrc}
              alt={site.name}
              width={56}
              height={56}
              className="rounded-full"
            />
          )}
          <div>
            <h1 className="mb-3 text-[20px] font-medium leading-tight">{site.name}</h1>
          </div>
        </div>

        <div className="space-y-4 text-[17px] leading-[1.65]">
          <p>{site.identity}</p>
          <p>
            I run Digest Media: <em className="font-serif italic">Newcastle Digest</em>, a free
            weekly newsletter with <strong className="font-medium">{site.stats.subscribers.toLocaleString()}+</strong> subscribers;{" "}
            <em className="font-serif italic">Testimo</em>, review software for Australian small
            businesses; and <em className="font-serif italic">Digest Studio</em>, websites and local
            SEO for Newcastle businesses.
          </p>
          <p>
            I write about building media and software with AI, and deciding{" "}
            <em className="font-serif italic">what's worth building</em>.
          </p>
        </div>

        <p className="mt-6 font-mono text-[13px] text-muted">
          <span className="tabular-nums">{site.stats.subscribers.toLocaleString()}+ subscribers</span> ·{" "}
          <span className="tabular-nums">{site.stats.openRate}% 4-week open rate</span> · weekly since{" "}
          <span className="tabular-nums">{site.stats.startYear}</span>
          <span className="ml-2 text-[12px]">as of {site.stats.asOf}</span>
        </p>
      </section>

      {/* Projects */}
      <section className="mb-12">
        <div className="space-y-0">
          {/* Newcastle Digest */}
          <div className="border-t border-hairline py-5">
            <div className="flex items-start gap-4">
              <div className="font-mono text-[13px] text-muted tabular-nums w-12 shrink-0">
                {site.projects.digest.year}
              </div>
              <div className="flex-1">
                <div className="mb-1 flex flex-wrap items-baseline gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-[rgb(var(--accent-green))]" />
                  {site.projects.digest.url ? (
                    <a
                      href={site.projects.digest.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium hover:opacity-70"
                    >
                      {site.projects.digest.name} ↗
                    </a>
                  ) : (
                    <span className="font-medium">{site.projects.digest.name}</span>
                  )}
                  <span className="ml-auto font-mono text-[13px] text-muted tabular-nums">
                    {site.projects.digest.subscribers.toLocaleString()}+ subscribers
                  </span>
                </div>
                <p className="mb-2 text-[15px] leading-relaxed text-muted">
                  {site.projects.digest.description}
                </p>
                <div className="flex gap-3 text-[14px]">
                  {site.projects.digest.subscribeUrl && (
                    <a
                      href={site.projects.digest.subscribeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted hover:text-foreground"
                    >
                      Subscribe ↗
                    </a>
                  )}
                  {site.projects.digest.archiveUrl && (
                    <a
                      href={site.projects.digest.archiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted hover:text-foreground"
                    >
                      Read an issue ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Testimo */}
          <div className="border-t border-hairline py-5">
            <div className="flex items-start gap-4">
              {site.projects.testimo.year && (
                <div className="font-mono text-[13px] text-muted tabular-nums w-12 shrink-0">
                  {site.projects.testimo.year}
                </div>
              )}
              {!site.projects.testimo.year && <div className="w-12 shrink-0" />}
              <div className="flex-1">
                <div className="mb-1 flex flex-wrap items-baseline gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-[rgb(var(--accent-green))]" />
                  {site.projects.testimo.url ? (
                    <a
                      href={site.projects.testimo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium hover:opacity-70"
                    >
                      {site.projects.testimo.name} ↗
                    </a>
                  ) : (
                    <span className="font-medium">{site.projects.testimo.name}</span>
                  )}
                  <span className="ml-auto font-mono text-[13px] text-muted tabular-nums">
                    ${site.projects.testimo.price} AUD/mo
                  </span>
                </div>
                <p className="text-[15px] leading-relaxed text-muted">
                  {site.projects.testimo.description}
                </p>
              </div>
            </div>
          </div>

          {/* Digest Studio */}
          <div className="border-t border-hairline py-5">
            <div className="flex items-start gap-4">
              {site.projects.studio.year && (
                <div className="font-mono text-[13px] text-muted tabular-nums w-12 shrink-0">
                  {site.projects.studio.year}
                </div>
              )}
              {!site.projects.studio.year && <div className="w-12 shrink-0" />}
              <div className="flex-1">
                <div className="mb-1 flex items-baseline gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-[rgb(var(--accent-green))]" />
                  {site.projects.studio.url ? (
                    <a
                      href={site.projects.studio.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium hover:opacity-70"
                    >
                      {site.projects.studio.name} ↗
                    </a>
                  ) : (
                    <span className="font-medium">{site.projects.studio.name}</span>
                  )}
                </div>
                <p className="text-[15px] leading-relaxed text-muted">
                  {site.projects.studio.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Writing */}
      <section className="mb-12 border-t border-hairline pt-5">
        {recentPosts.length > 0 ? (
          <>
            <div className="space-y-3">
              {recentPosts.map((post) => (
                <Link
                  key={post._id}
                  href={`/writing/${post.slug.current}`}
                  className="flex items-baseline justify-between gap-4 hover:opacity-70"
                >
                  <span className="text-[16px]">{post.title}</span>
                  <span className="shrink-0 font-mono text-[13px] text-muted tabular-nums">
                    {new Date(post.publishedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </Link>
              ))}
            </div>
            <Link
              href="/writing"
              className="mt-4 inline-block text-[14px] text-muted hover:text-foreground"
            >
              All posts →
            </Link>
          </>
        ) : (
          <div>
            <p className="mb-3 text-[14px] font-medium text-muted">I write about</p>
            <div className="mb-4 space-y-2">
              {site.writing.topics.map((topic, i) => (
                <p key={i} className="text-[15px] leading-relaxed">
                  {topic}
                </p>
              ))}
            </div>
            <p className="text-[15px] leading-relaxed text-muted">
              Until the first post is up, I post on X at{" "}
              <a
                href={site.x.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:opacity-70"
              >
                @{site.x.handle} ↗
              </a>
            </p>
          </div>
        )}
      </section>

      {/* Now */}
      {showNow && (
        <section className="mb-12 border-t border-hairline pt-5">
          <p className="mb-3 text-[14px] text-muted">
            Updated {site.now.updated}, {site.location}
          </p>
          <div className="mb-3 space-y-2">
            {site.now.items.map((item, i) => (
              <p key={i} className="text-[15px] leading-relaxed">
                {item}
              </p>
            ))}
          </div>
          <Link
            href="/now"
            className="inline-block text-[14px] text-muted hover:text-foreground"
          >
            More →
          </Link>
        </section>
      )}

      {/* Contact */}
      <section className="mb-8 border-t border-hairline pt-5">
        <p className="text-[15px] leading-relaxed">
          Reach me on X at{" "}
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
              {" "}
              or{" "}
              <a href={`mailto:${site.email}`} className="hover:opacity-70">
                {site.email}
              </a>
            </>
          )}
        </p>
      </section>

      {/* Footer */}
      <footer className="border-t border-hairline pt-5 font-mono text-[12px] text-muted">
        <NewcastleTime /> · Built with Next.js, Sanity and Vercel
      </footer>
    </main>
  );
}
