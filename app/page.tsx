import Link from "next/link";
import { getAllPosts } from "@/sanity/lib/api";
import { siteConfig } from "@/lib/config/site";

export default async function HomePage() {
  const recentPosts = (await getAllPosts()).slice(0, 5);

  return (
    <main className="mx-auto max-w-[650px] px-6 py-16 md:py-24">
      <header className="mb-16">
        <h1 className="mb-3 text-[32px] font-medium leading-tight tracking-tight">
          Kyle Extrem
        </h1>
        <p className="text-[17px] leading-relaxed text-secondary">
          {siteConfig.location}
        </p>
      </header>

      <section className="mb-16 space-y-6 text-[17px] leading-relaxed">
        <p>
          I build media and software. I run{" "}
          <Link href="/work" className="underline underline-offset-4">
            Digest Media
          </Link>
          : three businesses in Newcastle, Australia.
        </p>
        
        <p>
          I write about building media, software and AI, and about deciding
          what's worth building.
        </p>

        <p>
          I build with {siteConfig.tools.join(", ")}.
        </p>
      </section>

      <section className="mb-16">
        <h2 className="mb-6 text-[13px] font-medium uppercase tracking-wide text-tertiary">
          Projects
        </h2>
        <div className="space-y-8">
          {siteConfig.projects.map((project) => (
            <div key={project.name}>
              <div className="mb-1 flex items-baseline gap-3">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium underline decoration-1 underline-offset-4"
                >
                  {project.name}
                </a>
                {"metric" in project && project.metric && (
                  <span className="text-[15px] text-tertiary">
                    {"subscribers" in project.metric
                      ? `${project.metric.subscribers.toLocaleString()} subscribers, ${project.metric.openRate}% open rate`
                      : project.metric.price}
                  </span>
                )}
              </div>
              <p className="text-[15px] leading-relaxed text-secondary">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {recentPosts.length > 0 && (
        <section className="mb-16">
          <h2 className="mb-6 text-[13px] font-medium uppercase tracking-wide text-tertiary">
            Writing
          </h2>
          <div className="space-y-4">
            {recentPosts.map((post) => (
              <div key={post._id}>
                <Link
                  href={`/writing/${post.slug.current}`}
                  className="group block"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-medium underline decoration-1 underline-offset-4 group-hover:decoration-2">
                      {post.title}
                    </span>
                    <span className="text-[15px] text-tertiary">
                      {new Date(post.publishedAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Link
              href="/writing"
              className="text-[15px] underline decoration-1 underline-offset-4"
            >
              All posts →
            </Link>
          </div>
        </section>
      )}

      <footer className="border-t border-border pt-8 text-[15px] text-tertiary">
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
