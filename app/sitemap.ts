import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config/site";

// Revalidate every 60 seconds (time-based ISR)
export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let posts: MetadataRoute.Sitemap = [];

  // Only fetch posts if Sanity is configured
  if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    try {
      const { getAllPostSlugs } = await import("@/sanity/lib/api");
      const postSlugs = await getAllPostSlugs();

      posts = postSlugs.map((slug) => ({
        url: `${siteConfig.siteUrl}/writing/${slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      }));
    } catch (error) {
      console.error("Error fetching posts for sitemap:", error);
    }
  }

  return [
    {
      url: siteConfig.siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.siteUrl}/work`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.siteUrl}/writing`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.siteUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.siteUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...posts,
  ];
}
