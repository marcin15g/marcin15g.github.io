# AI news digests

One JSON file per day (`YYYY-MM-DD.json`), written by the scheduled news agent
following [`agents/news/INSTRUCTIONS.md`](../../agents/news/INSTRUCTIONS.md)
and rendered at `/news/` and `/news/feed.xml`.

Every file is validated against [`lib/news-schema.ts`](../../lib/news-schema.ts)
during the build; check locally with `npm run validate:news`. To remove a bad
story, edit or delete the file and push.
