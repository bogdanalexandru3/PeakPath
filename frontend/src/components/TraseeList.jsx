import TraseuCard from "./TraseuCard.jsx";
import styles from "./TraseeList.module.css";

export default function TraseeList({ trasee, taskuri, onToggle, onDelete }) {
  const lista = trasee || taskuri || [];

  if (lista.length === 0) {
    return (
      <p className="empty" data-testid="empty">
        Nu există niciun traseu adăugat încă.
      </p>
    );
  }

  const planificate = lista.filter((t) => !t.parcurs && !t.gata);
  const parcurse = lista.filter((t) => t.parcurs || t.gata);

  return (
    <div className={styles.sections}>
      {/* Secțiunea Trasee Planificate */}
      <div className={`${styles.section} ${styles.sectionPlanificate}`}>
        <div className={styles.titleBar}>
          <div className={styles.titleGroup}>
            <span className={`${styles.bullet} ${styles.orangeBullet}`} aria-hidden="true"></span>
            <h3>Trasee Planificate</h3>
          </div>
          <span className={`${styles.count} mono`}>{planificate.length} trasee</span>
        </div>

        <ul className={`${styles.grid} cards-container`}>
          {planificate.length === 0 ? (
            <li className={styles.emptyCard}>
              <div className={styles.emptyContent}>
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M3 20L10 7L15 15L18.5 10L22 20H3Z" strokeLinejoin="round" />
                </svg>
                <p>Toate traseele din listă au fost parcurse!</p>
                <span className={styles.emptySub}>Planifică o drumeție nouă din formularul alăturat.</span>
              </div>
            </li>
          ) : (
            planificate.map((traseu) => (
              <TraseuCard
                key={traseu.id}
                traseu={traseu}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            ))
          )}
        </ul>
      </div>

      {/* Secțiunea Trasee Parcurse */}
      <div className={`${styles.section} ${styles.sectionParcurse}`}>
        <div className={styles.titleBar}>
          <div className={styles.titleGroup}>
            <span className={`${styles.bullet} ${styles.emeraldBullet}`} aria-hidden="true"></span>
            <h3>Trasee Parcurse</h3>
          </div>
          <span className={`${styles.count} ${styles.countTeal} mono`}>{parcurse.length} finalizate</span>
        </div>

        <ul className={`${styles.grid} cards-container`}>
          {parcurse.length === 0 ? (
            <li className={styles.emptyCard}>
              <div className={styles.emptyContent}>
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p>Niciun traseu marcat ca parcurs încă.</p>
                <span className={styles.emptySub}>Bifează căsuța „Parcurs” de pe card după finalizarea unei drumeții.</span>
              </div>
            </li>
          ) : (
            parcurse.map((traseu) => (
              <TraseuCard
                key={traseu.id}
                traseu={traseu}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
