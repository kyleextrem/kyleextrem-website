import { getAllPosts } from "@/sanity/lib/api";
import { siteConfig } from "@/lib/config/site";

// Revalidate every 60 seconds (time-based ISR)
export const revalidate = 60;

export async function GET() {
  const posts = await getAllPosts();

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>The Working File · Kyle Extrem</title>
    <link>${siteConfig.siteUrl}/writing</link>
    <description>Notes on local media, newsletters, travel and Newcastle by Kyle Extrem</description>
    <language>en-AU</language>
    <atom:link href="${siteConfig.siteUrl}/writing/rss.xml" rel="self" type="application/rss+xml" />
    ${posts
      .map(
        (post) => `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${siteConfig.siteUrl}/writing/${post.slug.current}</link>
      <guid isPermaLink="true">${siteConfig.siteUrl}/writing/${post.slug.current}</guid>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
      ${post.excerpt ? `<description>${escapeXml(post.excerpt)}</description>` : ""}
    </item>`
      )
      .join("")}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "s-maxage=3600, stale-while-revalidate",
    },
  });
}

function escapeXml(unsafe: string): string {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      case "'":
        return "&apos;";
      case '"':
        return "&quot;";
      default:
        return c;
    }
  });
}
