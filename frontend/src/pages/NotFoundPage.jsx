import { Link } from "react-router-dom";
import styles from "./NotFoundPage.module.css";

export default function NotFoundPage() {
  return (
    <div className={styles.container}>
      <section className={`panel ${styles.panel}`} data-testid="not-found">
        <span className={styles.icon} aria-hidden="true">🌫️</span>
        <span className={styles.code}>EROARE 404 // TRASEU INEXISTENT</span>
        <h2>Pagina nu există</h2>
        <p className="info">Adresa cerută nu duce către nicio creastă cunoscută.</p>
        <Link to="/" className={styles.backBtn}>
          ← Înapoi la trasee
        </Link>
      </section>
    </div>
  );
}
