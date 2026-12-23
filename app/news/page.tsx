import { NewsArchive, newsMetadata } from "./NewsArchive";

export const metadata = newsMetadata(1);

export default function NewsPage() {
  return <NewsArchive page={1} />;
}
