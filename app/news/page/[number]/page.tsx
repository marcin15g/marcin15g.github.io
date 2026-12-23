import { getNewsDays } from "@/lib/news";
import { NewsArchive, newsMetadata, PAGE_SIZE } from "../../NewsArchive";

export const dynamicParams = false;

export function generateStaticParams() {
  const total = Math.ceil(getNewsDays().length / PAGE_SIZE);
  return Array.from({ length: total - 1 }, (_, index) => ({ number: String(index + 2) }));
}

type Props = { params: Promise<{ number: string }> };

export async function generateMetadata({ params }: Props) {
  return newsMetadata(Number((await params).number));
}

export default async function ArchivePage({ params }: Props) {
  return <NewsArchive page={Number((await params).number)} />;
}
