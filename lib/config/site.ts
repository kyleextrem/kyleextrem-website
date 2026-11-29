export const siteConfig = {
  name: "Kyle Extrem",
  siteUrl: "https://www.kyleextrem.com",
  description:
    "Kyle Extrem builds media and software in Newcastle, Australia. He runs Newcastle Digest, Testimo and Digest Studio.",
  location: "Newcastle, NSW, Australia",

  // Verified stats as of 15 Nov 2026
  stats: {
    digestSubscribers: 7680,
    digestOpenRate: 55, // percentage, last 4 weeks
    testimoPricing: 49, // AUD/month
    digestStartYear: 2024,
    statsAsOf: "15 Nov 2026",
  },

  projects: [
    {
      name: "Newcastle Digest",
      url: "https://www.newcastledigest.com",
      description: "Free weekly newsletter on Newcastle life, food and events",
      metric: { subscribers: 7680, openRate: 55 },
    },
    {
      name: "Testimo",
      url: "https://www.testimo.com.au",
      description:
        "Review software for Australian small businesses. Collects Google reviews, testimonials and referrals from one link after a job",
      metric: { price: "$49 AUD/month" },
    },
    {
      name: "Digest Studio",
      url: "https://www.digeststudio.com.au",
      description: "Websites, local SEO and campaigns for Newcastle businesses",
    },
  ],

  social: {
    x: "https://x.com/kyledigestmedia",
    // LinkedIn intentionally omitted
    // Instagram count unverified, omitted
  },

  author: {
    name: "Kyle Extrem",
    email: "kyle@newcastledigest.com",
  },

  // Tech stack mentioned on site
  tools: ["Cursor", "Next.js", "Vercel", "Supabase"],
} as const;
