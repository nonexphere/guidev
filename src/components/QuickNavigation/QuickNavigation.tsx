import { Link } from "react-router-dom";
import { quickNav } from "../../content/home";
import styles from "./QuickNavigation.module.css";

export function QuickNavigation() {
  return (
    <nav
      id="quick-navigation"
      className={styles.section}
      aria-label="Navegação rápida"
    >
      <div className="site-container">
        <div className={styles.container}>
          {quickNav.map((item) => (
            <Link key={item.href + item.label} to={item.href} className={styles.item}>
              <img src={item.icon} alt="" aria-hidden width={20} height={20} />
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
