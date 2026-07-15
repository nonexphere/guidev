import { Link } from "react-router-dom";
import styles from "./Button.module.css";

type Variant = "gold_outline_emphasis" | "dark_outline" | "text_link";

type Props = {
  href: string;
  label: string;
  icon?: string;
  variant?: Variant;
  fullWidth?: boolean;
  className?: string;
};

export function Button({
  href,
  label,
  icon,
  variant = "gold_outline_emphasis",
  fullWidth = false,
  className = "",
}: Props) {
  const classes = [
    styles.button,
    styles[variant],
    fullWidth ? styles.fullWidth : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {icon ? (
        <img src={icon} alt="" aria-hidden className={styles.icon} />
      ) : null}
      <span>{label}</span>
    </>
  );

  if (href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a className={classes} href={href}>
        {content}
      </a>
    );
  }

  return (
    <Link className={classes} to={href}>
      {content}
    </Link>
  );
}
