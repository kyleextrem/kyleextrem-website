const services = [
  {
    label: "Freelance writing",
    description:
      "Local stories, food, travel, culture, business. Direct and specific.",
  },
  {
    label: "Newsletter consulting",
    description:
      "Strategy, content, growth, monetisation. I've done it from scratch and I know what works.",
  },
  {
    label: "Content strategy",
    description:
      "For businesses that want to build something that lasts. Not just posts, a system.",
  },
  {
    label: "Modern marketing",
    description:
      "I run Digest Studio to help Newcastle businesses with marketing that actually reflects how people consume content today. Social, email, AI tools, automation applied practically, not theoretically.",
  },
  {
    label: "Sponsorships & partnerships",
    description:
      "7,000 Newcastle readers. 60% open rate. The best local audience in the region.",
  },
  {
    label: "Speaking & podcasts",
    description:
      "Newsletters, local media, building in Newcastle, growing an audience from zero. Happy to talk about any of it.",
  },
] as const;

export default function WorkWithMePage() {
  return (
    <main className="mx-auto max-w-content px-6 pb-16 pt-12 md:px-0 md:pt-12">
      <h1 className="mb-8 font-heading text-[32px] font-bold">
        Work with me
      </h1>

      <p className="mb-8">
        I&apos;m Kyle. I&apos;ve grown Newcastle Digest from nothing to 7,000
        readers and a 60% open rate. I&apos;ve built the content, the audience,
        and the tools behind it. Here&apos;s what I can help you with.
      </p>

      <div className="space-y-8">
        {services.map((service) => (
          <div key={service.label}>
            <p className="m-0 font-semibold">{service.label}</p>
            <p className="m-0 mt-1 text-sm text-muted">{service.description}</p>
          </div>
        ))}
      </div>

      <p className="mt-10">
        Get in touch →{" "}
        <a
          href="mailto:kyle@newcastledigest.com"
          className="text-foreground underline underline-offset-2"
        >
          kyle@newcastledigest.com
        </a>
      </p>
    </main>
  );
}
