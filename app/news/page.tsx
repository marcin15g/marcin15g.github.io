import type { Metadata } from "next";
import { ArrowIcon } from "@/components/Icons";
import { profile } from "@/content/profile";
import { formatNewsDate, getNewsDays } from "@/lib/news";

const title = `AI news — ${profile.name}`;
const description =
  "A daily digest of AI news — models, research, tools and agents — collected and summarised by a scheduled AI agent.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/news/",
    types: { "application/rss+xml": [{ url: "/news/feed.xml", title: "AI news" }] },
  },
  openGraph: { type: "website", url: "/news/", title, description, siteName: profile.name },
  twitter: { card: "summary_large_image", title, description },
};

/** How many days the page shows; older files stay in the repo and the feed. */
const DAYS_SHOWN = 30;

export default function NewsPage() {
  const days = getNewsDays().slice(0, DAYS_SHOWN);
  const year = new Date().getFullYear();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <a className="logo" href="/" aria-label="Home">
          <span className="bracket">[</span>mg<span className="bracket">]</span>
        </a>
        <nav aria-label="Site">
          <ul>
            <li>
              <a href="/">portfolio</a>
            </li>
            <li>
              <a href="/news/" aria-current="page">
                news
              </a>
            </li>
            <li>
              <a href="/news/feed.xml">rss</a>
            </li>
          </ul>
        </nav>
      </header>

      <main id="main" className="section news">
        <h1 className="section-heading">
          <span className="section-index">&gt;</span>ai news
        </h1>
        <p className="section-lead">
          A daily digest of what happened in AI, collected and summarised by a scheduled Claude
          agent and published from this site&apos;s repository. Summaries are machine-written —
          follow the links for the full story.
        </p>

        {days.length === 0 ? (
          <p className="card news-empty">No digests yet — the first one lands after the next scheduled run.</p>
        ) : (
          days.map((day) => (
            <section key={day.date} id={day.date} className="news-day" aria-labelledby={`h-${day.date}`}>
              <h2 id={`h-${day.date}`} className="subheading">
                <a href={`#${day.date}`}>
                  <time dateTime={day.date}>{formatNewsDate(day.date, true)}</time>
                </a>
              </h2>
              {day.overview && <p className="news-overview">{day.overview}</p>}
              <ul className="news-list">
                {day.items.map((item) => (
                  <li key={item.url} className="card news-item">
                    <p className="news-meta">
                      {item.source} · <time dateTime={item.publishedAt}>{formatNewsDate(item.publishedAt)}</time>
                    </p>
                    <h3>
                      <a href={item.url} target="_blank" rel="noopener noreferrer nofollow ugc">
                        {item.title}
                        <ArrowIcon className="icon-sm" />
                      </a>
                    </h3>
                    <p className="news-summary">{item.summary}</p>
                    <ul className="tags" aria-label="Topics">
                      {item.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}
      </main>

      <footer className="site-footer">
        <p>
          © {year} {profile.name}
        </p>
        <p>
          <a href="/">portfolio</a> ·{" "}
          <a href="https://github.com/marcin15g/marcin15g.github.io/tree/master/content/news" target="_blank" rel="noreferrer">
            news source files
          </a>
        </p>
      </footer>
    </>
  );
}
