// Validates content/news/*.json without a full build:
//   npm run validate:news
// Uses Node's built-in TypeScript type stripping (Node 22.18+).
import fs from "node:fs";
import path from "node:path";
import { validateNewsFiles } from "../lib/news-schema.ts";

const dir = path.join(import.meta.dirname, "..", "content", "news");
const names = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort() : [];

const errors: string[] = [];
const files = names.flatMap((fileName) => {
  try {
    return [{ fileName, data: JSON.parse(fs.readFileSync(path.join(dir, fileName), "utf8")) as unknown }];
  } catch (e) {
    errors.push(`${fileName}: invalid JSON (${(e as Error).message})`);
    return [];
  }
});
errors.push(...validateNewsFiles(files));

if (errors.length > 0) {
  console.error(`✗ ${errors.length} problem(s) in content/news:\n  ${errors.join("\n  ")}`);
  process.exit(1);
}
console.log(`✓ ${names.length} news file(s) valid`);
