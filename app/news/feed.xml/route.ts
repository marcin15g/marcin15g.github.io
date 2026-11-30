import { profile } from "@/content/profile";
import { getNewsDays } from "@/lib/news";

// Rendered once at build time into out/news/feed.xml.
export const dynamic = "force-static";

const FEED_ITEMS = 100;

function xml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const days = getNewsDays();
  const pageUrl = `${profile.siteUrl}/news/`;
  const items = days
    .flatMap((day) => day.items.map((item) => ({ day, item })))
    .slice(0, FEED_ITEMS)
    .map(
      ({ day, item }) => `    <item>
      <title>${xml(item.title)}</title>
      <link>${xml(item.url)}</link>
      <guid isPermaLink="true">${xml(item.url)}</guid>
      <pubDate>${new Date(day.generatedAt).toUTCString()}</pubDate>
${item.tags.map((t) => `      <category>${xml(t)}</category>`).join("\n")}
      <description>${xml(`${item.source}: ${item.summary}`)}</description>
    </item>`,
    )
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>AI news — ${xml(profile.name)}</title>
    <link>${pageUrl}</link>
    <atom:link href="${profile.siteUrl}/news/feed.xml" rel="self" type="application/rss+xml" />
    <description>A daily digest of AI news, collected and summarised by a scheduled AI agent.</description>
    <language>en</language>
${days[0] ? `    <lastBuildDate>${new Date(days[0].generatedAt).toUTCString()}</lastBuildDate>\n` : ""}${items}
  </channel>
</rss>
`;

  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
