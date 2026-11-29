import Link from "next/link";
import { getAllPosts } from "@/sanity/lib/api";
import { siteConfig } from "@/lib/config/site";

export default async function HomePage() {
  const recentPosts = (await getAllPosts()).slice(0, 5);

  return (
    <main className="mx-auto max-w-[650px] px-6 py-16 md:py-20">
      <section className="mb-16 space-y-5 text-[16px] leading-[1.7]">
        <p>
          I build media and software in Newcastle, Australia. I run Digest Media: Newcastle Digest, Testimo and Digest Studio.
        </p>
      </section>

      <section className="mb-20">
        <h2 className="mb-8 text-[11px] font-medium uppercase tracking-wider text-tertiary">
          Projects
        </h2>
        <div className="space-y-10">
          {siteConfig.projects.map((project) => (
            <div key={project.name}>
              <h3 className="mb-1 text-[18px] font-medium leading-tight">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-1 underline-offset-4"
                >
                  {project.name}
                </a>
              </h3>
              {"metric" in project && project.metric && (
                <p className="mb-2 text-[14px] leading-relaxed text-tertiary">
                  {"subscribers" in project.metric
                    ? `${project.metric.subscribers.toLocaleString()} subscribers · ${project.metric.openRate}% open rate`
                    : project.metric.price}
                </p>
              )}
              <p className="text-[16px] leading-[1.7] text-secondary">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {recentPosts.length > 0 && (
        <section className="mb-20">
          <h2 className="mb-8 text-[11px] font-medium uppercase tracking-wider text-tertiary">
            Writing
          </h2>
          <div className="space-y-5">
            {recentPosts.map((post) => (
              <article key={post._id}>
                <Link
                  href={`/writing/${post.slug.current}`}
                  className="group block"
                >
                  <h3 className="mb-1 text-[16px] font-medium leading-tight underline decoration-1 underline-offset-4 group-hover:decoration-2">
                    {post.title}
                  </h3>
                  <time className="text-[14px] text-tertiary">
                    {new Date(post.publishedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </time>
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <Link
              href="/writing"
              className="text-[14px] text-secondary underline decoration-1 underline-offset-4 hover:text-foreground"
            >
              All posts →
            </Link>
          </div>
        </section>
      )}

      <footer className="border-t border-border pt-6 text-[14px] text-tertiary">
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
