import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "@/components/ExternalLink";
import { PhotoGrid } from "@/components/PhotoGrid";
import { PostList } from "@/components/PostList";
import { SectionHeading } from "@/components/SectionHeading";
import { SocialLinks } from "@/components/SocialLinks";
import { getProfilePhotoSrc } from "@/lib/profile";
import { getAllPosts } from "@/lib/posts";
import { getPhotoFilenames } from "@/lib/photos";
import { ThemeToggle } from "@/components/ThemeToggle";

const buildingItems = [
  {
    name: "Newcastle Digest",
    note: "Weekly newsletter for Newcastle locals",
    href: "https://newcastledigest.com.au",
    external: true,
  },
  {
    name: "Testimo",
    note: "Google review automation for local businesses",
    href: "https://testimo.com.au",
    external: true,
  },
  {
    name: "Digest Studio",
    note: "Newcastle marketing studio",
    href: "https://digeststudio.com.au",
    external: true,
  },
  {
    name: "The Working File",
    note: "Personal newsletter on local media, travel, Newcastle",
    href: "https://working-file.beehiiv.com",
    external: true,
  },
] as const;

export default function HomePage() {
  const recentPosts = getAllPosts().slice(0, 3);
  const hasPhotos = getPhotoFilenames().length > 0;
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
        <SocialLinks className="mt-2" />
      </header>

      <div className="space-y-4 text-[18px] leading-[1.8]">
        <p>I&apos;m Kyle, a Newcastle-based solopreneur.</p>
        <p>
          I built Newcastle Digest from nothing. It&apos;s now one of
          Newcastle&apos;s largest independent newsletters with over 7,000
          subscribers. Off the back of it I&apos;ve launched Digest Studio, a
          marketing studio helping Newcastle businesses grow, and a handful of
          software products built around problems I kept running into along the
          way.
        </p>
        <p>
          I believe local media is having a moment. People are turning away from
          traditional outlets and toward independent creators who actually know
          their city. It&apos;s a more sustainable, people-first model, and
          it&apos;s only getting bigger.
        </p>
        <p>
          This site is where I share what I&apos;m learning, about building an
          audience, launching products, and running a local media business. If
          you&apos;re a Newcastle business looking to grow, or a newsletter
          operator anywhere in the world trying to build something real, I&apos;d
          love to help.
        </p>
      </div>

      <SectionHeading>
        Things I&apos;m building // Things I&apos;ve built
      </SectionHeading>
      <ul className="list-none space-y-2 p-0">
        {buildingItems.map((item) => (
          <li key={item.name}>
            {item.external ? (
              <ExternalLink href={item.href} className="no-underline hover:underline">
                {item.name}
              </ExternalLink>
            ) : (
              <Link href={item.href} className="no-underline hover:underline">
                {item.name}
              </Link>
            )}
            <span className="text-muted"> ({item.note})</span>
          </li>
        ))}
      </ul>

      {recentPosts.length > 0 ? (
        <>
          <SectionHeading>Recent writing</SectionHeading>
          <PostList posts={recentPosts} />
          <p className="mt-4">
            <Link href="/writing" className="no-underline hover:underline">
              All posts →
            </Link>
          </p>
        </>
      ) : null}

      {hasPhotos ? (
        <>
          <SectionHeading>Photos</SectionHeading>
          <PhotoGrid limit={6} />
          <p className="mt-4">
            <Link href="/photos" className="no-underline hover:underline">
              More →
            </Link>
          </p>
          <p className="mt-2 text-sm text-muted">Shot on Sony A6700</p>
        </>
      ) : null}

      <SectionHeading>Work with me</SectionHeading>
      <p>
        I&apos;m available for freelance writing, newsletter consulting, content
        strategy, and partnerships through Newcastle Digest. If you&apos;re working
        on something in Newcastle or local media, get in touch.
      </p>
      <p className="mt-4">
        <Link href="/work-with-me" className="no-underline hover:underline">
          More →
        </Link>
      </p>

      <footer className="mt-16 text-sm text-muted">
        Kyle Extrem · Newcastle, NSW
      </footer>
    </main>
  );
}
