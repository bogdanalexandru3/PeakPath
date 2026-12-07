import styles from "./DesprePage.module.css";

export default function DesprePage() {
  return (
    <div className={styles.container}>
      <section className={`panel ${styles.article}`}>
        <span className={styles.eyebrow}>DESPRE PLATFORMA PEAKPATH</span>
        <h2>Jurnal modern pentru planificarea expedițiilor montane</h2>
        <p className={styles.intro}>
          <strong>PeakPath</strong> este o aplicație web dedicată pasionaților de drumeții alpine,
          dezvoltată pe parcursul semestrului în cadrul disciplinei <em>Tehnologii Web</em> la
          Universitatea Națională de Știință și Tehnologie POLITEHNICA București.
        </p>

        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 20L10 7L15 15L18.5 10L22 20H3Z" strokeLinejoin="round" />
              </svg>
            </div>
            <h3>Planificare & Jurnal</h3>
            <p>
              Înregistrează trasee viitoare, clasifică-le după masiv și dificultate și bifează
              obiectivele atinse pe munte.
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={`${styles.featureIcon} ${styles.orangeIcon}`} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="4" width="20" height="16" rx="3" />
                <path d="M7 9l3 3-3 3M13 15h4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3>MariaDB & API REST</h3>
            <p>
              Backend în Node.js și Express 5 conectat prin pool la baza de date MariaDB în Docker,
              cu interogări parametrizate, <code>LEFT JOIN</code> între <code>trasee</code> și <code>masive</code> și CRUD complet.
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
              </svg>
            </div>
            <h3>Securitate JWT & Rute Private</h3>
            <p>
              Autentificare cu parole salvate ca hash <code>bcrypt</code> și token-uri JWT verificate pe server prin middleware, cu separarea completă a traseelor pe utilizator și rute private în React Router.
            </p>
          </div>
        </div>

        <div className={styles.stackSection}>
          <h3>Tehnologii utilizate</h3>
          <div className={styles.badgeList}>
            <span className={styles.stackBadge}>React 19</span>
            <span className={styles.stackBadge}>Vite</span>
            <span className={styles.stackBadge}>React Router 7</span>
            <span className={styles.stackBadge}>CSS Modules</span>
            <span className={`${styles.stackBadge} ${styles.tealBadge}`}>Node.js & Express 5</span>
            <span className={`${styles.stackBadge} ${styles.tealBadge}`}>JWT & bcryptjs</span>
            <span className={`${styles.stackBadge} ${styles.tealBadge}`}>MariaDB 11.4 (Docker)</span>
            <span className={`${styles.stackBadge} ${styles.tealBadge}`}>mysql2 Pool & SQL Parametrizat</span>
          </div>
        </div>
      </section>
    </div>
  );
}
