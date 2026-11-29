import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "@/components/ExternalLink";
import { SectionHeading } from "@/components/SectionHeading";
import { SocialLinks } from "@/components/SocialLinks";
import { getProfilePhotoSrc } from "@/lib/profile";
import { getAllPosts as getAllSanityPosts } from "@/sanity/lib/api";
import { ThemeToggle } from "@/components/ThemeToggle";
import { siteConfig } from "@/lib/config/site";

export default async function HomePage() {
  const recentPosts = (await getAllSanityPosts()).slice(0, 1);
  const profilePhotoSrc = getProfilePhotoSrc();

  return (
    <main className="mx-auto max-w-content px-6 pb-16 pt-16 md:px-0 md:pt-16">
      <div className="fixed right-6 top-6 z-20">
        <ThemeToggle />
      </div>
      <header className="mb-12">
        {profilePhotoSrc ? (
          <div className="relative mb-4 h-[80px] w-[80px] overflow-hidden rounded-full">
            <Image
              src={profilePhotoSrc}
              alt="Kyle Extrem"
              width={80}
              height={80}
              className="h-[80px] w-[80px] object-cover"
              priority
            />
          </div>
        ) : null}
        <p className="mb-0 font-heading text-[28px] font-bold leading-none">
          Kyle Extrem
        </p>
        <p className="mt-1 text-sm text-muted">Newcastle, NSW</p>
        <SocialLinks className="mt-2" />
      </header>

      <div className="space-y-4 text-[18px] leading-[1.8]">
        <p>
          I&apos;m Kyle. I live in Newcastle, NSW and run three businesses here.
        </p>

        <div className="space-y-3">
          <div>
            <p className="mb-1 font-semibold">Newcastle Digest</p>
            <p className="mb-1 text-[16px]">
              A free weekly email about what&apos;s on in Newcastle. It goes out every
              Wednesday.
            </p>
            <p className="text-sm text-muted">
              {siteConfig.stats.digestSubscribers} subscribers ·{" "}
              {siteConfig.stats.digestOpenRate} open rate (last 4 weeks) ·{" "}
              {siteConfig.stats.digestInstagram} Instagram followers [KYLE TO CONFIRM]
            </p>
            <p>
              →{" "}
              <ExternalLink
                href={siteConfig.links.newcastleDigest}
                className="no-underline hover:underline"
              >
                {siteConfig.links.newcastleDigest}
              </ExternalLink>
            </p>
          </div>

          <div>
            <p className="mb-1 font-semibold">Testimo</p>
            <p className="mb-1 text-[16px]">
              Review software for Australian small businesses. You send one link after
              a job, and the customer can leave a Google review, photos, a testimonial
              or a referral.
            </p>
            <p>
              →{" "}
              <ExternalLink
                href={siteConfig.links.testimo}
                className="no-underline hover:underline"
              >
                {siteConfig.links.testimo}
              </ExternalLink>
            </p>
          </div>

          <div>
            <p className="mb-1 font-semibold">Digest Studio</p>
            <p className="mb-1 text-[16px]">
              Websites, local SEO and content for Newcastle businesses.
            </p>
            <p>
              →{" "}
              <ExternalLink
                href={siteConfig.links.digestStudio}
                className="no-underline hover:underline"
              >
                {siteConfig.links.digestStudio}
              </ExternalLink>
            </p>
          </div>
        </div>
      </div>

      {recentPosts.length > 0 ? (
        <>
          <SectionHeading>Latest writing</SectionHeading>
          <ul className="list-none space-y-2 p-0">
            {recentPosts.map((post) => (
              <li key={post._id}>
                <Link
                  href={`/writing/${post.slug.current}`}
                  className="no-underline hover:underline"
                >
                  {post.title}
                </Link>
                <span className="text-muted">
                  {" "}
                  ·{" "}
                  {new Date(post.publishedAt).toLocaleDateString("en-AU", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4">
            <Link href="/writing" className="no-underline hover:underline">
              All posts →
            </Link>
          </p>
        </>
      ) : null}

      <div className="mt-12">
        <Link
          href="/contact"
          className="inline-block rounded-md bg-foreground px-6 py-3 font-medium text-background no-underline hover:opacity-90"
        >
          Get in touch →
        </Link>
      </div>

      <footer className="mt-16 text-sm text-muted">
        <small>Figures as of {siteConfig.stats.asOf}.</small>
      </footer>
    </main>
  );
}
