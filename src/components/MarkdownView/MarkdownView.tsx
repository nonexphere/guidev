import { renderMarkdown } from "../../lib/markdown";
import styles from "./MarkdownView.module.css";

type Props = {
  markdown: string;
  className?: string;
};

export function MarkdownView({ markdown, className = "" }: Props) {
  const html = renderMarkdown(markdown);
  return (
    <div
      className={`${styles.prose} ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
