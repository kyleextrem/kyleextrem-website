export const site = {
  name: "Kyle Extrem",
  location: "Newcastle, Australia",
  identity: "I build media and software in Newcastle, Australia.",
  
  // Optional: set to null if not provided
  photoSrc: "/photos/kyle.jpeg",
  email: "kyle@newcastledigest.com",
  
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
      description: "Free weekly newsletter on Newcastle life, food and events",
      subscribers: 7680,
      openRate: 55, // 4-week open rate
      url: "https://www.newcastledigest.com",
      subscribeUrl: "https://www.newcastledigest.com/#subscribe",
      archiveUrl: "https://www.newcastledigest.com/previous-newsletters",
    },
    testimo: {
      name: "Testimo",
      year: null as number | null,
      description:
        "Review software for Australian small businesses. Collects Google reviews, testimonials and referrals from one link after a job",
      price: 49, // AUD/month
      url: "https://www.testimo.com.au",
    },
    studio: {
      name: "Digest Studio",
      year: null as number | null,
      description: "Websites, local SEO and campaigns for Newcastle businesses",
      url: "https://digeststudio.com.au",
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
