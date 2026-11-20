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
          <span className={`${styles.bullet} ${styles.orangeBullet}`} aria-hidden="true"></span>
          <h3>Trasee Planificate</h3>
          <span className={`${styles.count} mono`}>({planificate.length})</span>
        </div>

        <div className={styles.scrollTrack} tabIndex={0} aria-label="Listă orizontală trasee planificate">
          <ul className={`${styles.row} cards-container`}>
            {planificate.length === 0 ? (
              <li className={styles.emptyCard}>
                <div className={styles.emptyContent}>
                  <span className={styles.emptyIcon}>🏔️</span>
                  <p>Toate traseele sunt parcurse!</p>
                  <span className={styles.emptySub}>Planifică o drumeție nouă din formular.</span>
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
      </div>

      {/* Secțiunea Trasee Parcurse */}
      <div className={`${styles.section} ${styles.sectionParcurse}`}>
        <div className={styles.titleBar}>
          <span className={`${styles.bullet} ${styles.emeraldBullet}`} aria-hidden="true"></span>
          <h3>Trasee Parcurse</h3>
          <span className={`${styles.count} mono`}>({parcurse.length})</span>
        </div>

        <div className={styles.scrollTrack} tabIndex={0} aria-label="Listă orizontală trasee parcurse">
          <ul className={`${styles.row} cards-container`}>
            {parcurse.length === 0 ? (
              <li className={styles.emptyCard}>
                <div className={styles.emptyContent}>
                  <span className={styles.emptyIcon}>🧭</span>
                  <p>Niciun traseu parcurs încă.</p>
                  <span className={styles.emptySub}>Bifează butonul rotund când finalizezi o drumeție!</span>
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
    </div>
  );
}
