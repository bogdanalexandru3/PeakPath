import styles from "./DesprePage.module.css";

export default function DesprePage() {
  return (
    <div className={styles.container}>
      <section className={`panel ${styles.article}`}>
        <h2>Despre PeakPath</h2>
        <p className={styles.intro}>
          <strong>PeakPath</strong> este un jurnal modern de trasee montane și expediții alpine,
          dezvoltat pe parcursul semestrului în cadrul disciplinei <em>Tehnologii Web</em> la
          Universitatea Națională de Știință și Tehnologie POLITEHNICA București.
        </p>

        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <h3>🏔️ Planificare & Jurnal</h3>
            <p>
              Înregistrează trasee viitoare, clasifică-le după masiv și dificultate și bifează
              obiectivele atinse.
            </p>
          </div>

          <div className={styles.featureCard}>
            <h3>📸 Format Polaroid Alpin</h3>
            <p>
              Prezentare tactilă tip galerie foto cu derulare orizontală dedicată pentru trasee planificate și parcurse.
            </p>
          </div>

          <div className={styles.featureCard}>
            <h3>🧭 Arhitectură SPA & Rute</h3>
            <p>
              Navigare instantanee fără reîncărcare de pagină (React Router) și stilizare modulară izolată (CSS Modules).
            </p>
          </div>
        </div>

        <div className={styles.stackSection}>
          <p>
            <strong>Stack Tehnologic:</strong> React 19, Vite, React Router, CSS Modules, Node.js, Express, MariaDB, Docker.
          </p>
          <div style={{ marginTop: "10px" }}>
            <span className={styles.stackBadge}>React 19</span>
            <span className={styles.stackBadge}>Vite</span>
            <span className={styles.stackBadge}>React Router 7</span>
            <span className={styles.stackBadge}>CSS Modules</span>
            <span className={styles.stackBadge}>json-server</span>
          </div>
        </div>
      </section>
    </div>
  );
}
