// Schema and validation for the AI news feed in content/news/*.json.
//
// The files are written by a scheduled Claude agent that reads untrusted web
// pages, so everything is checked strictly before it can reach the site: the
// build fails on any invalid file. This module has no imports so that
// `npm run validate:news` can run it with plain Node (type stripping).

export const NEWS_TAGS = [
  "models",
  "research",
  "tools",
  "agents",
  "open-source",
  "industry",
  "policy",
  "safety",
  "hardware",
] as const;

export type NewsTag = (typeof NEWS_TAGS)[number];

export type NewsItem = {
  /** Headline, in plain text. */
  title: string;
  /** Link to the original article; https only. */
  url: string;
  /** Publisher or site name, e.g. "Hugging Face blog". */
  source: string;
  /** Day the original was published, YYYY-MM-DD. */
  publishedAt: string;
  /** Two or three sentences in the agent's own words. */
  summary: string;
  tags: NewsTag[];
};

export type NewsDay = {
  /** The day this digest covers, YYYY-MM-DD; must match the file name. */
  date: string;
  /** When the agent wrote the file, ISO 8601 with a time zone. */
  generatedAt: string;
  /** Optional one-paragraph overview of the day. */
  overview?: string;
  items: NewsItem[];
};

export const NEWS_FILE_PATTERN = /^(\d{4}-\d{2}-\d{2})\.json$/;

const LIMITS = {
  items: 15,
  title: 200,
  source: 80,
  summary: 700,
  overview: 1000,
  url: 500,
  tags: 4,
};

const DAY_KEYS = ["date", "generatedAt", "overview", "items"];
const ITEM_KEYS = ["title", "url", "source", "publishedAt", "summary", "tags"];

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function isIsoDate(v: unknown): v is string {
  if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(v);
}

function checkText(errors: string[], at: string, v: unknown, max: number, required = true) {
  if (v === undefined && !required) return;
  if (typeof v !== "string" || v.trim() === "") {
    errors.push(`${at}: must be a non-empty string`);
    return;
  }
  if (v.length > max) errors.push(`${at}: longer than ${max} characters`);
  // Plain text only: no markup, no control characters.
  if (/[<>]/.test(v)) errors.push(`${at}: must not contain "<" or ">"`);
  if (/[\u0000-\u0009\u000b-\u001f\u007f]/.test(v)) errors.push(`${at}: contains control characters`);
}

function checkUnknownKeys(errors: string[], at: string, obj: Record<string, unknown>, allowed: string[]) {
  for (const key of Object.keys(obj)) {
    if (!allowed.includes(key)) errors.push(`${at}: unknown field "${key}"`);
  }
}

/** Returns a list of problems; an empty list means `data` is a valid NewsDay. */
export function validateNewsDay(fileName: string, data: unknown): string[] {
  const errors: string[] = [];
  const match = NEWS_FILE_PATTERN.exec(fileName);
  if (!match) return [`${fileName}: file name must be YYYY-MM-DD.json`];
  if (!isRecord(data)) return [`${fileName}: must be a JSON object`];

  checkUnknownKeys(errors, fileName, data, DAY_KEYS);

  if (!isIsoDate(data.date)) errors.push(`${fileName}: "date" must be a valid YYYY-MM-DD date`);
  else if (data.date !== match[1]) errors.push(`${fileName}: "date" must match the file name`);

  if (
    typeof data.generatedAt !== "string" ||
    !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/.test(data.generatedAt) ||
    Number.isNaN(Date.parse(data.generatedAt))
  ) {
    errors.push(`${fileName}: "generatedAt" must be an ISO 8601 timestamp with a time zone`);
  }

  checkText(errors, `${fileName}: overview`, data.overview, LIMITS.overview, false);

  if (!Array.isArray(data.items) || data.items.length === 0) {
    errors.push(`${fileName}: "items" must be a non-empty array`);
    return errors;
  }
  if (data.items.length > LIMITS.items) {
    errors.push(`${fileName}: at most ${LIMITS.items} items per day`);
  }

  data.items.forEach((item, i) => {
    const at = `${fileName}: items[${i}]`;
    if (!isRecord(item)) {
      errors.push(`${at}: must be an object`);
      return;
    }
    checkUnknownKeys(errors, at, item, ITEM_KEYS);
    checkText(errors, `${at}.title`, item.title, LIMITS.title);
    checkText(errors, `${at}.source`, item.source, LIMITS.source);
    checkText(errors, `${at}.summary`, item.summary, LIMITS.summary);

    if (typeof item.url !== "string" || item.url.length > LIMITS.url) {
      errors.push(`${at}.url: must be a string of at most ${LIMITS.url} characters`);
    } else {
      let url: URL | null = null;
      try {
        url = new URL(item.url);
      } catch {
        errors.push(`${at}.url: not a valid URL`);
      }
      if (url && (url.protocol !== "https:" || url.username || url.password)) {
        errors.push(`${at}.url: must be an https URL without credentials`);
      }
    }

    if (!isIsoDate(item.publishedAt)) {
      errors.push(`${at}.publishedAt: must be a valid YYYY-MM-DD date`);
    } else if (isIsoDate(data.date) && item.publishedAt > data.date) {
      errors.push(`${at}.publishedAt: is after the digest date`);
    }

    if (
      !Array.isArray(item.tags) ||
      item.tags.length === 0 ||
      item.tags.length > LIMITS.tags ||
      !item.tags.every((t) => (NEWS_TAGS as readonly unknown[]).includes(t)) ||
      new Set(item.tags).size !== item.tags.length
    ) {
      errors.push(`${at}.tags: 1–${LIMITS.tags} distinct tags from: ${NEWS_TAGS.join(", ")}`);
    }
  });

  return errors;
}

/** Normalises a URL for duplicate detection across days. */
export function newsUrlKey(url: string): string {
  try {
    const u = new URL(url);
    u.hash = "";
    for (const p of [...u.searchParams.keys()]) {
      if (p.startsWith("utm_")) u.searchParams.delete(p);
    }
    return `${u.host.replace(/^www\./, "")}${u.pathname.replace(/\/$/, "")}${u.search}`;
  } catch {
    return url;
  }
}

/**
 * Validates a whole set of days (file name -> parsed JSON), including that no
 * article appears twice across the feed.
 */
export function validateNewsFiles(files: { fileName: string; data: unknown }[]): string[] {
  const errors: string[] = [];
  const seen = new Map<string, string>();
  for (const { fileName, data } of files) {
    const fileErrors = validateNewsDay(fileName, data);
    errors.push(...fileErrors);
    if (fileErrors.length > 0) continue;
    for (const item of (data as NewsDay).items) {
      const key = newsUrlKey(item.url);
      const first = seen.get(key);
      if (first) errors.push(`${fileName}: duplicate article ${item.url} (already in ${first})`);
      else seen.set(key, fileName);
    }
  }
  return errors;
}
