import { useEffect, useState } from "react";
import TraseuForm from "../components/TraseuForm.jsx";
import TraseeList from "../components/TraseeList.jsx";
import {
  createTraseu,
  deleteTraseu,
  fetchMasive,
  fetchTrasee,
  updateTraseu,
} from "../api.js";
import styles from "./TraseePage.module.css";

export default function TraseePage() {
  const [trasee, setTrasee] = useState([]);
  const [masive, setMasive] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Rulează o singură dată la montare
  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        // cele două cereri pleacă în paralel
        const [dateTrasee, dateMasive] = await Promise.all([
          fetchTrasee(),
          fetchMasive(),
        ]);
        if (!ignore) {
          setTrasee(dateTrasee);
          setMasive(dateMasive);
        }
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

  async function handleAdd(traseu) {
    const creat = await createTraseu(traseu);
    setTrasee((prev) => [creat, ...prev]); // cele mai noi primele, ca la server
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
    <div className={styles.page}>
      {/* Panou compact de statistici */}
      <div className={styles.statsBar} aria-label="Statistici trasee montane">
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Total</span>
            <strong className={styles.statValue}>{trasee.length}</strong>
          </div>

          <div className={styles.statCard}>
            <span className={styles.statLabel}>Planificate</span>
            <strong className={`${styles.statValue} ${styles.orangeAccent}`}>{planificate}</strong>
          </div>

          <div className={styles.statCard}>
            <span className={styles.statLabel}>Parcurse</span>
            <strong className={`${styles.statValue} ${styles.emeraldAccent}`}>{parcurse}</strong>
          </div>

          <div className={`${styles.statCard} ${styles.progressCard}`}>
            <div className={styles.progressTop}>
              <span className={styles.statLabel}>Progres</span>
              <span className={styles.statBadge}>{procentProgres}%</span>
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
        </div>
      </div>

      {/* Grilă principală: Panou Formular Stânga + Panou Liste Dreapta */}
      <div className={styles.container}>
        <section className={`panel ${styles.formPanel}`}>
          <div className={styles.panelHeader}>
            <div className={styles.panelHeaderIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M5 12h14" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h2>Planifică un traseu</h2>
          </div>
          <TraseuForm masive={masive} onSubmit={handleAdd} />
        </section>

        <section className={`panel ${styles.trailsListPanel}`}>
          <div className={styles.panelHeader}>
            <div className={`${styles.panelHeaderIcon} ${styles.tealHeaderIcon}`} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 19 21 12 17 5 21 12 2" strokeLinejoin="round" />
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
