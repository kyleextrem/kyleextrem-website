import { SocialLinks } from "@/components/SocialLinks";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-content px-6 pb-16 pt-12 md:px-0 md:pt-12">
      <h1 className="mb-8 font-heading text-[32px] font-bold">About</h1>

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

      <SocialLinks variant="text" className="mt-8" />
    </main>
  );
}
