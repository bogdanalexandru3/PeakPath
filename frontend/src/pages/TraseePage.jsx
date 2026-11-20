import { useEffect, useState } from "react";
import TraseuForm from "../components/TraseuForm.jsx";
import TraseeList from "../components/TraseeList.jsx";
import { createTraseu, deleteTraseu, fetchTrasee, updateTraseu } from "../api.js";
import styles from "./TraseePage.module.css";

export default function TraseePage() {
  const [trasee, setTrasee] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Rulează o singură dată la montare
  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const data = await fetchTrasee();
        if (!ignore) setTrasee(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, []);

  // Întâi serverul, apoi state-ul: în listă ajunge doar ce s-a salvat
  async function handleAdd(traseu) {
    const creat = await createTraseu(traseu);
    setTrasee((prev) => [...prev, creat]);
  }

  async function handleToggle(id) {
    const traseu = trasee.find((t) => t.id === id);
    if (!traseu) return;

    try {
      const actualizat = await updateTraseu(id, { parcurs: !traseu.parcurs });
      setTrasee((prev) => prev.map((t) => (t.id === id ? actualizat : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTraseu(id);
      setTrasee((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const planificate = trasee.filter((t) => !t.parcurs).length;
  const parcurse = trasee.length - planificate;
  const procentProgres = trasee.length > 0 ? Math.round((parcurse / trasee.length) * 100) : 0;

  return (
    <div>
      {/* Mini-panou de statistici monospace și bară de progres */}
      <div className={styles.statsDashboard} aria-label="Statistici trasee montane">
        <div className={styles.statsRow}>
          <div className={styles.statPill}>
            <span className={styles.statLabel}>TOTAL</span>
            <span className={`${styles.statValue} mono`}>{trasee.length}</span>
          </div>
          <div className={styles.statDivider} aria-hidden="true">/</div>
          <div className={styles.statPill}>
            <span className={styles.statLabel}>PLANIFICATE</span>
            <span className={`${styles.statValue} ${styles.orangeAccent} mono`}>{planificate}</span>
          </div>
          <div className={styles.statDivider} aria-hidden="true">/</div>
          <div className={styles.statPill}>
            <span className={styles.statLabel}>PARCURSE</span>
            <span className={`${styles.statValue} ${styles.emeraldAccent} mono`}>{parcurse}</span>
          </div>
          <div className={`${styles.statBadge} mono`}>
            <span>{procentProgres}%</span>
          </div>
        </div>

        <div className={styles.progressBarTrack} title={`Progres: ${procentProgres}% parcurs`}>
          <div
            className={styles.progressBarFill}
            style={{ width: `${procentProgres}%` }}
            role="progressbar"
            aria-valuenow={procentProgres}
            aria-valuemin="0"
            aria-valuemax="100"
          />
        </div>
      </div>

      {/* Grilă principală: Panou Formular Stânga + Panou Liste Dreapta */}
      <div className={styles.container}>
        <section className={`panel ${styles.formPanel}`}>
          <div className={styles.panelHeader}>
            <div className={styles.panelHeaderIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
              </svg>
            </div>
            <h2>Planifică un traseu</h2>
          </div>
          <TraseuForm onAdd={handleAdd} />
        </section>

        <section className={`panel ${styles.trailsListPanel}`}>
          <div className={styles.panelHeader}>
            <div className={styles.panelHeaderIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 19 21 12 17 5 21 12 2" />
              </svg>
            </div>
            <h2>Traseele mele</h2>
          </div>

          {loading && (
            <p className="info" data-testid="loading">
              <span className="loading-spinner" aria-hidden="true"></span>
              Se încarcă traseele montane...
            </p>
          )}

          {error && (
            <p className="error" data-testid="error">
              {error}
            </p>
          )}

          {!loading && (
            <TraseeList
              trasee={trasee}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          )}
        </section>
      </div>
    </div>
  );
}
