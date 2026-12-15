# marcin15g.github.io

Personal portfolio of Marcin Grzebyk, served at https://marcin15g.github.io.

Built with Next.js (App Router) as a static export and deployed to GitHub Pages
by the workflow in `.github/workflows/deploy.yml` on every push to `master`.

## Editing content

All text — about, experience, projects, skills, certifications, courses,
education and links —
lives in [`content/profile.ts`](content/profile.ts). Edit it and push; the page
rebuilds automatically.

## AI news feed

`/news/` (and the RSS feed at `/news/feed.xml`) shows a daily AI news digest.
A Claude Code scheduled task follows
[`agents/news/INSTRUCTIONS.md`](agents/news/INSTRUCTIONS.md): it writes
`content/news/YYYY-MM-DD.json` and opens a pull request. The build validates
every news file against [`lib/news-schema.ts`](lib/news-schema.ts); if it
passes and the PR only adds news files, the workflow merges and deploys it.

## Local development

```bash
npm ci
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
npm run validate:news   # check content/news/*.json
```

## Structure

- `app/` — layout, page, global styles, favicon and share image
- `components/` — particle background, scroll reveal, icons
- `content/profile.ts` — page content
- `content/news/` — daily AI news digests (JSON)
- `lib/news-schema.ts`, `lib/news.ts` — news schema, validation and loading
- `agents/news/INSTRUCTIONS.md` — what the scheduled news agent does
- `public/images/` — portrait
