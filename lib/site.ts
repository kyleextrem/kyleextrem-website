export const site = {
  name: "Kyle Extrem",
  location: "Newcastle, Australia",
  identity: "I build media and software in Newcastle, Australia.",
  
  // Optional: set to null if not provided
  photoSrc: null as string | null,
  email: null as string | null,
  
  // Social
  x: {
    handle: "kyledigestmedia",
    url: "https://x.com/kyledigestmedia",
  },
  
  // Projects
  projects: {
    digest: {
      name: "Newcastle Digest",
      year: 2024,
      description: "A free weekly newsletter on Newcastle life, food and events",
      subscribers: 7680,
      openRate: 55, // 4-week open rate
      url: "https://www.newcastledigest.com",
      subscribeUrl: null as string | null,
      archiveUrl: null as string | null,
    },
    testimo: {
      name: "Testimo",
      year: null as number | null,
      description:
        "Collects Google reviews, testimonials and referrals from one link after a job",
      price: 49, // AUD/month
      url: null as string | null,
    },
    studio: {
      name: "Digest Studio",
      year: null as number | null,
      description: "Websites, local SEO and campaigns for Newcastle businesses",
      url: null as string | null,
    },
  },
  
  // Stats
  stats: {
    subscribers: 7680,
    openRate: 55,
    startYear: 2024,
    asOf: "Nov 2026",
  },
  
  // Tech stack
  tools: ["Cursor", "Next.js", "Vercel", "Supabase"],
  
  // Now page (set items to populate the page)
  now: {
    updated: null as string | null, // e.g. "December 2026"
    items: [] as string[],
  },
  
  // About writing
  writing: {
    topics: [
      "Running a local newsletter, with real numbers",
      "Build vs sell: deciding what's worth building",
      "Software I build with AI, and what it does",
    ],
  },
} as const;
