import { DateBookmark } from "./DateBookmark";
import type { Metadata } from "next";
import { ArrowIcon } from "@/components/Icons";
import { profile } from "@/content/profile";
import { formatNewsDate, getNewsDays } from "@/lib/news";

export function newsMetadata(page: number): Metadata {
  const url = newsUrl(page);
  const title = `AI news${page > 1 ? ` · Page ${page}` : ""} — ${profile.name}`;
  const description =
    "A daily digest of AI news — models, research, tools and agents — collected and summarised by a scheduled AI agent.";

  return {
    title,
    description,
    alternates: {
      canonical: url,
      types: { "application/rss+xml": [{ url: "/news/feed.xml", title: "AI news" }] },
    },
    openGraph: { type: "website", url, title, description, siteName: profile.name },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const PAGE_SIZE = 3;

function newsUrl(page: number) {
  return page === 1 ? "/news/" : `/news/page/${page}/`;
}

function Pagination({ page, total }: { page: number; total: number }) {
  if (total <= 1) return null;
  return (
    <nav className="news-pagination" aria-label="News pages">
      {page > 1 && <a rel="prev" href={newsUrl(page - 1)}>← Newer</a>}
      <span>Page {page} of {total}</span>
      {page < total && <a rel="next" href={newsUrl(page + 1)}>Older →</a>}
    </nav>
  );
}

export function NewsArchive({ page }: { page: number }) {
  const archive = getNewsDays();
  const total = Math.ceil(archive.length / PAGE_SIZE);
  const days = archive.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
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

        <DateBookmark dates={archive.map((day) => day.date)} pageSize={PAGE_SIZE} />
        <Pagination page={page} total={total} />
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
        <Pagination page={page} total={total} />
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
