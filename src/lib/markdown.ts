import { marked } from "marked";
import { enhanceMarkdownHeadings } from "./articles";

marked.setOptions({
  gfm: true,
  breaks: true,
});

function sanitize(html: string): string {
  return html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi, "")
    .replace(/<object[\s\S]*?>[\s\S]*?<\/object>/gi, "")
    .replace(/<embed[\s\S]*?>/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript:/gi, "")
    .replace(/data:text\/html/gi, "");
}

export function renderMarkdown(md: string, opts?: { headingIds?: boolean }): string {
  const source = opts?.headingIds ? enhanceMarkdownHeadings(md || "") : md || "";
  const raw = marked.parse(source, { async: false }) as string;
  return sanitize(raw);
}
