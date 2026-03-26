import { remark } from "remark";
import remarkHtml from "remark-html";
import { guideContent } from "./content";

export async function getGuideHtml(): Promise<string> {
  const result = await remark()
    .use(remarkHtml, { sanitize: false })
    .process(guideContent);
  return result.toString();
}

export interface TocItem {
  id: string;
  text: string;
  level: number;
}

export async function getToc(): Promise<TocItem[]> {
  const headings: TocItem[] = [];
  const lines = guideContent.split("\n");

  for (const line of lines) {
    const match = line.match(/^(#{1,3})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      const text = match[2].replace(/[*_`]/g, "");
      const id = text
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");
      headings.push({ id, text, level });
    }
  }

  return headings;
}
