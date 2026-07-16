import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Stagger index for entrance delay */
  delayIndex?: number;
  /** Hero uses larger offset / longer stagger step */
  hero?: boolean;
  as?: "div" | "section" | "article" | "li";
};

export function Reveal({
  children,
  className = "",
  delayIndex = 0,
  hero = false,
  as = "div",
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const Tag = as;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      el.classList.add("is-visible");
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const step = hero
    ? "var(--duration-stagger-hero)"
    : "var(--duration-stagger-step)";
  const style = {
    ["--reveal-delay" as string]: `calc(${delayIndex} * ${step})`,
  } as CSSProperties;

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={`reveal ${hero ? "reveal-hero" : ""} ${className}`.trim()}
      style={style}
    >
      {children}
    </Tag>
  );
}
