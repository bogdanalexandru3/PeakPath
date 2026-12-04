import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import TraseuForm from "../components/TraseuForm.jsx";
import {
  deleteTraseu,
  fetchMasive,
  fetchTraseu,
  updateTraseu,
} from "../api.js";
import { ETICHETE_DIFICULTATE } from "../constants.js";
import styles from "./TraseuDetaliuPage.module.css";

export default function TraseuDetaliuPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [traseu, setTraseu] = useState(null);
  const [masive, setMasive] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editare, setEditare] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Se reîncarcă când se schimbă id-ul din URL
  useEffect(() => {
    let ignore = false;

    Promise.all([fetchTraseu(id), fetchMasive()])
      .then(([dateTraseu, dateMasive]) => {
        if (!ignore) {
          setTraseu(dateTraseu);
          setMasive(dateMasive);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  // „Modifică” din CRUD
  async function handleSave(modificari) {
    const actualizat = await updateTraseu(traseu.id, modificari);
    setTraseu(actualizat);
    setEditare(false);
    setSaveSuccess(true);
  }

  // „Șterge” din CRUD (din pagina de detaliu)
  async function handleDelete() {
    if (!window.confirm(`Ștergi „${traseu.titlu}”?`)) return;
    try {
      await deleteTraseu(traseu.id);
      navigate("/"); // înapoi la listă după ștergere
    } catch (err) {
      setError(err.message);
    }
  }

  // Schimbare rapidă stare parcurs / planificat
  async function handleToggleStatus() {
    if (!traseu) return;
    try {
      const actualizat = await updateTraseu(traseu.id, {
        parcurs: !traseu.parcurs,
      });
      setTraseu(actualizat);
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <div className={styles.pageWrapper}>
        <p className="info" data-testid="loading">
          <span className="loading-spinner" aria-hidden="true"></span>
          Se încarcă detaliile traseului montan...
        </p>
      </div>
    );
  }

  if (error && !traseu) {
    return (
      <div className={styles.pageWrapper}>
        <section className="panel">
          <p className="error" data-testid="error">
            Traseul nu a putut fi încărcat: {error}
          </p>
          <Link to="/" className={styles.back}>
            ← Înapoi la listă
          </Link>
        </section>
      </div>
    );
  }

  if (!traseu) return null;

  const dificultateKey = traseu.dificultate ? traseu.dificultate.toLowerCase() : "mediu";
  const dificultate = ETICHETE_DIFICULTATE[dificultateKey] || {
    label: traseu.dificultate || "Mediu",
    className: "mediu",
    symbol: "▲",
    markText: "Marcaj Montan",
  };
  const isDone = Boolean(traseu.parcurs);

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.topBar}>
        <Link to="/" className={styles.back} title="Înapoi la jurnalul de trasee">
          ← Înapoi la listă
        </Link>
      </div>

      {saveSuccess && !editare && (
        <div className={styles.successToast} role="status">
          <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16" aria-hidden="true">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span>Modificările au fost salvate cu succes în baza de date!</span>
        </div>
      )}

      <section className={`panel ${styles.detail}`} data-testid="detail">
        {/* Antet Hero Alpin */}
        <div className={`${styles.hero}${isDone ? ` ${styles.heroParcurs}` : ""}`}>
          <svg className={styles.heroMountainSvg} viewBox="0 0 500 120" preserveAspectRatio="none" aria-hidden="true">
            <polygon points="0,120 70,50 140,85 240,25 340,75 420,40 500,80 500,120" fill="currentColor" />
          </svg>

          <div className={styles.heroContent}>
            <div className={styles.metaTags}>
              <span
                className={`badge badge-${dificultate.className}`}
                title={`Dificultate: ${dificultate.label} (${dificultate.markText})`}
              >
                <span className="trail-mark-symbol" aria-hidden="true">{dificultate.symbol}</span>
                <span>{dificultate.label}</span>
              </span>

              {isDone ? (
                <span className={styles.statusStamp} aria-label="Status: Parcurs">
                  <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z" />
                  </svg>
                  PARCURS
                </span>
              ) : (
                <span className={styles.statusWaypoint} aria-label="Status: Planificat">
                  PLANIFICAT
                </span>
              )}

              <span className={styles.idBadge}>ID #{traseu.id}</span>
            </div>

            {!editare && (
              <>
                <h2
                  className={`${styles.title}${isDone ? ` ${styles.done}` : ""}`}
                  data-testid="detail-title"
                >
                  {traseu.titlu}
                </h2>

                <p className={styles.masivSub}>
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>
                    Masiv Montan: <strong>{traseu.masiv_nume ?? "Fără masiv"}</strong>
                  </span>
                </p>
              </>
            )}
          </div>
        </div>

        {editare ? (
          <div className={styles.editSection}>
            <div className={styles.editHeader}>
              <h2>Editează traseu</h2>
            </div>

            <TraseuForm
              masive={masive}
              initial={traseu}
              onSubmit={handleSave}
              submitLabel="Salvează"
              resetDupaSalvare={false}
              arataStatus
              arataDetaliiExtra
            />

            <button
              type="button"
              className={styles.cancel}
              onClick={() => setEditare(false)}
            >
              Renunță
            </button>
          </div>
        ) : (
          <div className={styles.body}>
            {traseu.descriere && (
              <div className={styles.descCard}>
                <p>{traseu.descriere}</p>
              </div>
            )}

            <dl className={styles.fields}>
              <div className={styles.fieldCard}>
                <dt>Dificultate</dt>
                <dd>
                  <span className={`badge badge-${dificultate.className}`}>
                    {dificultate.symbol} {dificultate.label}
                  </span>
                </dd>
              </div>

              <div className={styles.fieldCard}>
                <dt>Masiv</dt>
                <dd>{traseu.masiv_nume ?? "Fără masiv"}</dd>
              </div>

              <div className={styles.fieldCard}>
                <dt>Status</dt>
                <dd>{isDone ? "Parcurs" : "Planificat"}</dd>
              </div>

              <div className={styles.fieldCard}>
                <dt>Creat la</dt>
                <dd className={styles.dateValue}>
                  {traseu.created_at
                    ? new Date(traseu.created_at).toLocaleString("ro-RO")
                    : "—"}
                </dd>
              </div>
            </dl>

            {/* Specificații tehnice de expediție */}
            <div className={styles.specsSection}>
              <h3>Fișă Tehnică de Drumeție</h3>
              <div className={styles.specsGrid}>
                <div className={styles.specItem}>
                  <span className={styles.specIconBox} aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="9" />
                      <polyline points="12 7 12 12 15.5 14" />
                    </svg>
                  </span>
                  <div className={styles.specInfo}>
                    <span className={styles.specLabel}>Durată estimată</span>
                    <span className={styles.specValue}>{traseu.durata || "Nespecificat"}</span>
                  </div>
                </div>

                <div className={styles.specItem}>
                  <span className={styles.specIconBox} aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                      <polyline points="16 7 22 7 22 13" />
                    </svg>
                  </span>
                  <div className={styles.specInfo}>
                    <span className={styles.specLabel}>Diferență de nivel</span>
                    <span className={styles.specValue}>{traseu.diferenta_nivel || "Nespecificat"}</span>
                  </div>
                </div>

                <div className={styles.specItem}>
                  <span className={styles.specIconBox} aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 20L10 7L15 15L18.5 10L22 20H3Z" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div className={styles.specInfo}>
                    <span className={styles.specLabel}>Altitudine maximă</span>
                    <span className={styles.specValue}>{traseu.altitudine_max || "Nespecificat"}</span>
                  </div>
                </div>

                <div className={styles.specItem}>
                  <span className={styles.specIconBox} aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" strokeLinecap="round" />
                    </svg>
                  </span>
                  <div className={styles.specInfo}>
                    <span className={styles.specLabel}>Sezon optim</span>
                    <span className={styles.specValue}>{traseu.sezon_optim || "Nespecificat"}</span>
                  </div>
                </div>
              </div>

              {traseu.echipament && (
                <div className={styles.equipmentBox}>
                  <div className={styles.equipmentTitle}>
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                    </svg>
                    <span>Echipament Montan Recomandat</span>
                  </div>
                  <p className={styles.equipmentText}>{traseu.echipament}</p>
                </div>
              )}
            </div>

            {error && (
              <p className="error" data-testid="error">
                {error}
              </p>
            )}

            {/* Butoane CRUD: Editează, Șterge, Comută Status */}
            <div className={styles.actions}>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setSaveSuccess(false);
                  setEditare(true);
                }}
                data-testid="detail-edit"
              >
                Editează
              </button>

              <button
                type="button"
                className={`btn-danger ${styles.deleteActionBtn}`}
                onClick={handleDelete}
                data-testid="detail-delete"
              >
                Șterge
              </button>

              <button
                type="button"
                className={`${styles.toggleActionBtn}${!isDone ? ` ${styles.planificatBtn}` : ""}`}
                onClick={handleToggleStatus}
                title={isDone ? "Marchează traseul ca planificat" : "Marchează traseul ca parcurs"}
              >
                <span>{isDone ? "✓ Traseu Parcurs" : "◯ Marchează ca Parcurs"}</span>
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
