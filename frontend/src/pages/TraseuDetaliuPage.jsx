import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchTraseu, updateTraseu } from "../api.js";
import { DIFICULTATI, ETICHETE_DIFICULTATE } from "../constants.js";
import styles from "./TraseuDetaliuPage.module.css";

export default function TraseuDetaliuPage() {
  const { id } = useParams();
  const [traseu, setTraseu] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Stare pentru modul de editare
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    titlu: "",
    masiv: "",
    dificultate: "mediu",
    durata: "",
    diferentaNivel: "",
    altitudineMax: "",
    sezonOptim: "",
    echipament: "",
    descriere: "",
  });
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState("");

  // Se reîncarcă când se schimbă id-ul din URL
  useEffect(() => {
    let ignore = false;

    fetchTraseu(id)
      .then((data) => {
        if (!ignore) {
          setTraseu(data);
          setError(null);
          // Pre-populare formular de editare
          setEditData({
            titlu: data.titlu || "",
            masiv: data.masiv || "",
            dificultate: data.dificultate || "mediu",
            durata: data.durata || "",
            diferentaNivel: data.diferentaNivel || "",
            altitudineMax: data.altitudineMax || "",
            sezonOptim: data.sezonOptim || "",
            echipament: data.echipament || "",
            descriere: data.descriere || "",
          });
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

  // Schimbare stare parcurs / planificat
  async function handleToggleStatus() {
    if (!traseu) return;
    try {
      const isDone = Boolean(traseu.parcurs || traseu.gata);
      const actualizat = await updateTraseu(traseu.id, {
        parcurs: !isDone,
      });
      setTraseu(actualizat);
    } catch (err) {
      setError(err.message);
    }
  }

  // Pornire mod editare
  function handleStartEdit() {
    if (!traseu) return;
    setEditData({
      titlu: traseu.titlu || "",
      masiv: traseu.masiv || "",
      dificultate: traseu.dificultate || "mediu",
      durata: traseu.durata || "",
      diferentaNivel: traseu.diferentaNivel || "",
      altitudineMax: traseu.altitudineMax || "",
      sezonOptim: traseu.sezonOptim || "",
      echipament: traseu.echipament || "",
      descriere: traseu.descriere || "",
    });
    setSaveError("");
    setSaveSuccess(false);
    setIsEditing(true);
  }

  // Anulare editare
  function handleCancelEdit() {
    setIsEditing(false);
    setSaveError("");
  }

  // Salvare modificări pe server
  async function handleSaveEdit(e) {
    e.preventDefault();
    if (!editData.titlu.trim()) {
      setSaveError("Denumirea traseului este obligatorie.");
      return;
    }

    setSaving(true);
    setSaveError("");

    try {
      const actualizat = await updateTraseu(traseu.id, {
        titlu: editData.titlu.trim(),
        masiv: editData.masiv.trim() || "Munții Carpați",
        dificultate: editData.dificultate,
        durata: editData.durata.trim() || "4 — 6 ore",
        diferentaNivel: editData.diferentaNivel.trim() || "+800 m / -800 m",
        altitudineMax: editData.altitudineMax.trim() || "2000 m",
        sezonOptim: editData.sezonOptim.trim() || "Iunie — Octombrie",
        echipament: editData.echipament.trim() || "Bocanci de munte, trusă prim-ajutor, apă",
        descriere: editData.descriere.trim(),
      });

      setTraseu(actualizat);
      setIsEditing(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 4000);
    } catch (err) {
      setSaveError(err.message);
    } finally {
      setSaving(false);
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

  if (error) {
    return (
      <div className={styles.pageWrapper}>
        <Link to="/" className={styles.back}>
          ← Înapoi la listă
        </Link>
        <section className="panel">
          <p className="error" data-testid="error">
            Traseul nu a putut fi încărcat: {error}
          </p>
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
  const isDone = Boolean(traseu.parcurs || traseu.gata);

  return (
    <div className={styles.pageWrapper}>
      {/* Bara superioară cu navigare și buton de editare */}
      <div className={styles.topBar}>
        <Link to="/" className={styles.back} title="Înapoi la jurnalul de trasee">
          ← Înapoi la trasee
        </Link>

        {!isEditing && (
          <button
            type="button"
            className={styles.editToggleBtn}
            onClick={handleStartEdit}
            title="Editează durata, echipamentul sau specificațiile traseului"
          >
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
            <span>Editează Fișa Traseului</span>
          </button>
        )}
      </div>

      {saveSuccess && (
        <div className={styles.successToast} role="status">
          <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16" aria-hidden="true">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span>Modificările au fost salvate cu succes pe server!</span>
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
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z"/>
                  </svg>
                  PARCURS
                </span>
              ) : (
                <span className={styles.statusWaypoint} aria-label="Status: În plan">
                  PLANIFICAT
                </span>
              )}

              <span className={styles.idBadge}>ID #{traseu.id}</span>
            </div>

            <h2 className={`${styles.title}${isDone ? ` ${styles.done}` : ""}`} data-testid="detail-title">
              {traseu.titlu}
            </h2>

            <p className={styles.masivSub}>
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>Masiv Montan: <strong>{traseu.masiv || "Munții Carpați"}</strong></span>
            </p>
          </div>
        </div>

        {/* Formular de Editare (dacă utilizatorul a apăsat Editează) */}
        {isEditing ? (
          <div className={styles.editSection}>
            <div className={styles.editHeader}>
              <h3>Editare Fișă Traseu Montan</h3>
            </div>

            {saveError && (
              <p className="error" style={{ marginBottom: "1rem" }}>
                {saveError}
              </p>
            )}

            <form onSubmit={handleSaveEdit} className={styles.editForm}>
              <div className={styles.editGrid}>
                {/* Denumire */}
                <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
                  <label htmlFor="edit-titlu">Denumire Traseu *</label>
                  <input
                    id="edit-titlu"
                    className={styles.input}
                    type="text"
                    maxLength={100}
                    value={editData.titlu}
                    onChange={(e) => setEditData({ ...editData, titlu: e.target.value })}
                    required
                  />
                </div>

                {/* Masiv */}
                <div className={styles.fieldGroup}>
                  <label htmlFor="edit-masiv">Masiv Montan</label>
                  <input
                    id="edit-masiv"
                    className={styles.input}
                    type="text"
                    maxLength={50}
                    value={editData.masiv}
                    onChange={(e) => setEditData({ ...editData, masiv: e.target.value })}
                  />
                </div>

                {/* Dificultate */}
                <div className={styles.fieldGroup}>
                  <label htmlFor="edit-dificultate">Grad de Dificultate</label>
                  <select
                    id="edit-dificultate"
                    className={styles.select}
                    value={editData.dificultate}
                    onChange={(e) => setEditData({ ...editData, dificultate: e.target.value })}
                  >
                    {DIFICULTATI.map((d) => (
                      <option key={d.value} value={d.value}>
                        {d.symbol} {d.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Durată estimată */}
                <div className={styles.fieldGroup}>
                  <label htmlFor="edit-durata">Durată Estimată</label>
                  <input
                    id="edit-durata"
                    className={styles.input}
                    type="text"
                    maxLength={40}
                    placeholder="Ex: 5 — 7 ore"
                    value={editData.durata}
                    onChange={(e) => setEditData({ ...editData, durata: e.target.value })}
                  />
                </div>

                {/* Diferență de nivel */}
                <div className={styles.fieldGroup}>
                  <label htmlFor="edit-nivel">Diferență de Nivel</label>
                  <input
                    id="edit-nivel"
                    className={styles.input}
                    type="text"
                    maxLength={100}
                    placeholder="Ex: +1200 m / -1200 m"
                    value={editData.diferentaNivel}
                    onChange={(e) => setEditData({ ...editData, diferentaNivel: e.target.value })}
                  />
                </div>

                {/* Altitudine maximă */}
                <div className={styles.fieldGroup}>
                  <label htmlFor="edit-altitudine">Altitudine Maximă</label>
                  <input
                    id="edit-altitudine"
                    className={styles.input}
                    type="text"
                    maxLength={100}
                    placeholder="Ex: 2544 m (Vf. Moldoveanu)"
                    value={editData.altitudineMax}
                    onChange={(e) => setEditData({ ...editData, altitudineMax: e.target.value })}
                  />
                </div>

                {/* Sezon optim */}
                <div className={styles.fieldGroup}>
                  <label htmlFor="edit-sezon">Sezon Optim</label>
                  <input
                    id="edit-sezon"
                    className={styles.input}
                    type="text"
                    maxLength={100}
                    placeholder="Ex: Iulie — Octombrie"
                    value={editData.sezonOptim}
                    onChange={(e) => setEditData({ ...editData, sezonOptim: e.target.value })}
                  />
                </div>

                {/* Echipament recomandat */}
                <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
                  <label htmlFor="edit-echipament">Echipament Recomandat</label>
                  <textarea
                    id="edit-echipament"
                    className={styles.textarea}
                    maxLength={120}
                    placeholder="Ex: Bocanci tehnici, cască alpinism, trusă prim-ajutor, lanternă frontală, 3L apă"
                    value={editData.echipament}
                    onChange={(e) => setEditData({ ...editData, echipament: e.target.value })}
                  />
                </div>

                {/* Descriere / Note traseu */}
                <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
                  <label htmlFor="edit-descriere">Descriere & Note de Traseu</label>
                  <textarea
                    id="edit-descriere"
                    className={styles.textarea}
                    maxLength={2000}
                    style={{ minHeight: "110px" }}
                    placeholder="Note descriptive despre dificultate, pasaje cheie, peisaj..."
                    value={editData.descriere}
                    onChange={(e) => setEditData({ ...editData, descriere: e.target.value })}
                  />
                </div>
              </div>

              {/* Butoane Salvare / Anulare */}
              <div className={styles.editActions}>
                <button
                  type="submit"
                  className={styles.saveBtn}
                  disabled={saving}
                >
                  {saving ? "Se salvează pe server..." : "Salvează Modificările"}
                </button>
                <button
                  type="button"
                  className={styles.cancelBtn}
                  onClick={handleCancelEdit}
                  disabled={saving}
                >
                  Anulează
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Modul de Vizualizare Normal */
          <div className={styles.body}>
            {/* Descriere dacă există */}
            {traseu.descriere && (
              <div className={styles.descCard}>
                <p>{traseu.descriere}</p>
              </div>
            )}

            {/* Listă de definiții (dl, dt, dd) conform cerinței Etapa 8 */}
            <dl className={styles.fields}>
              <div className={styles.fieldCard}>
                <dt>Masiv</dt>
                <dd>{traseu.masiv || "Munții Carpați"}</dd>
              </div>

              <div className={styles.fieldCard}>
                <dt>Dificultate</dt>
                <dd>
                  <span className={`badge badge-${dificultate.className}`}>
                    {dificultate.symbol} {dificultate.label}
                  </span>
                </dd>
              </div>

              <div className={styles.fieldCard}>
                <dt>Status</dt>
                <dd>{isDone ? "Parcurs în expediție" : "Obiectiv planificat"}</dd>
              </div>

              <div className={styles.fieldCard}>
                <dt>ID</dt>
                <dd className="mono">{traseu.id}</dd>
              </div>
            </dl>

            {/* Specificații tehnice de expediție reale */}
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
                    <span className={styles.specValue}>{traseu.durata || "4 — 6 ore"}</span>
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
                    <span className={styles.specValue}>{traseu.diferentaNivel || "+850 m / -850 m"}</span>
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
                    <span className={styles.specValue}>{traseu.altitudineMax || "2500 m"}</span>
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
                    <span className={styles.specValue}>{traseu.sezonOptim || "Iunie — Octombrie"}</span>
                  </div>
                </div>
              </div>

              {/* Echipament recomandat */}
              <div className={styles.equipmentBox}>
                <div className={styles.equipmentTitle}>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                  <span>Echipament Montan Recomandat</span>
                </div>
                <p className={styles.equipmentText}>
                  {traseu.echipament || "Bocanci de munte, trusă de prim-ajutor, lanternă frontală, jachetă antivânt și impermeabilă, rezervă de apă."}
                </p>
              </div>
            </div>

            {/* Bară de acțiuni rapide */}
            <div className={styles.actionsBar}>
              <button
                type="button"
                className={`${styles.toggleActionBtn}${!isDone ? ` ${styles.planificatBtn}` : ""}`}
                onClick={handleToggleStatus}
                title={isDone ? "Marchează traseul ca neparcurs" : "Marchează traseul ca parcurs"}
              >
                <span>{isDone ? "✓ Traseu Parcurs (Apasă pentru replanificare)" : "◯ Marchează ca Parcurs"}</span>
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
