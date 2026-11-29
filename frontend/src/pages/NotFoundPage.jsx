import { Link } from "react-router-dom";
import styles from "./NotFoundPage.module.css";

export default function NotFoundPage() {
  return (
    <div className={styles.container}>
      <section className={`panel ${styles.panel}`} data-testid="not-found">
        <div className={styles.iconWrap} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M3 20L10 7L15 15L18.5 10L22 20H3Z" strokeLinejoin="round" />
          </svg>
        </div>
        <span className={styles.code}>Eroare 404</span>
        <h2>Pagina nu există</h2>
        <p className={styles.desc}>
          Adresa cerută nu există în aplicație.
        </p>
        <Link to="/" className={styles.backBtn}>
          ← Înapoi la trasee
        </Link>
      </section>
    </div>
  );
}
