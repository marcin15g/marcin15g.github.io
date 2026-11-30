import fs from "node:fs";
import path from "node:path";
import { NEWS_FILE_PATTERN, validateNewsFiles, type NewsDay } from "./news-schema";

export const NEWS_DIR = path.join(process.cwd(), "content", "news");

/**
 * Reads every digest in content/news, newest first. Runs at build time only;
 * throws (failing the build) if any file is invalid.
 */
export function getNewsDays(): NewsDay[] {
  if (!fs.existsSync(NEWS_DIR)) return [];
  const files = fs
    .readdirSync(NEWS_DIR)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((fileName) => {
      const raw = fs.readFileSync(path.join(NEWS_DIR, fileName), "utf8");
      let data: unknown;
      try {
        data = JSON.parse(raw);
      } catch (e) {
        throw new Error(`content/news/${fileName}: invalid JSON (${(e as Error).message})`);
      }
      return { fileName, data };
    });

  const errors = validateNewsFiles(files);
  if (errors.length > 0) {
    throw new Error(`Invalid news files:\n  ${errors.join("\n  ")}`);
  }

  return files
    .filter((f) => NEWS_FILE_PATTERN.test(f.fileName))
    .map((f) => f.data as NewsDay)
    .sort((a, b) => b.date.localeCompare(a.date));
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function formatNewsDate(ymd: string, withWeekday = false): string {
  const d = new Date(`${ymd}T00:00:00Z`);
  const base = `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  return withWeekday ? `${WEEKDAYS[d.getUTCDay()]}, ${base}` : base;
}
