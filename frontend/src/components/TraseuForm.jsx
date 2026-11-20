import { useState } from "react";
import { DIFICULTATI, TITLU_MAX } from "../constants.js";
import styles from "./TraseuForm.module.css";

// Formular controlat: state-ul React este sursa de adevăr pentru câmpuri
export default function TraseuForm({ onAdd }) {
  const [titlu, setTitlu] = useState("");
  const [masiv, setMasiv] = useState("");
  const [dificultate, setDificultate] = useState("mediu");
  const [durata, setDurata] = useState("");
  const [echipament, setEchipament] = useState("");
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  function valideaza() {
    const t = titlu.trim();
    if (t === "") return "Titlul este obligatoriu.";
    if (t.length > TITLU_MAX) return `Titlul are maximum ${TITLU_MAX} de caractere.`;
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault(); // oprește reîncărcarea paginii
    const mesaj = valideaza();
    if (mesaj) {
      setEroare(mesaj);
      return;
    }

    setEroare("");
    setTrimite(true);

    try {
      await onAdd({
        titlu: titlu.trim(),
        masiv: masiv.trim() || "Munții Bucegi",
        dificultate,
        durata: durata.trim() || "4 — 6 ore",
        echipament: echipament.trim() || "Bocanci de munte, trusă prim-ajutor, apă",
        parcurs: false,
      });
      setTitlu("");
      setMasiv("");
      setDificultate("mediu");
      setDurata("");
      setEchipament("");
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <form className={`task-form ${styles.form}`} onSubmit={handleSubmit} noValidate data-testid="form">
      {/* Câmp Titlu cu micro-iconiță de traseu */}
      <div className={styles.fieldGroup}>
        <label htmlFor="input-titlu">
          <span>Denumire Traseu</span>
          <span className={styles.required}>*</span>
        </label>
        <div className={styles.inputWithIcon}>
          <svg
            className={styles.inputIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M4 19L9 8L13 14L16 10L20 19H4Z" strokeLinejoin="round" />
            <path d="M9 8L11 11" stroke="var(--accent-orange)" strokeLinecap="round" />
          </svg>
          <input
            id="input-titlu"
            type="text"
            value={titlu}
            onChange={(e) => setTitlu(e.target.value)}
            placeholder="Ex: Creasta Pietrei Craiului"
            maxLength={TITLU_MAX}
            aria-invalid={Boolean(eroare)}
            data-testid="form-title"
          />
        </div>
      </div>

      {/* Câmp Masiv Montan cu micro-iconiță de pin topo */}
      <div className={styles.fieldGroup}>
        <label htmlFor="input-masiv">
          <span>Masiv Montan</span>
          <span className={styles.optional}>(opțional)</span>
        </label>
        <div className={styles.inputWithIcon}>
          <svg
            className={styles.inputIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <circle cx="12" cy="10" r="3" />
            <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
          </svg>
          <input
            id="input-masiv"
            type="text"
            value={masiv}
            onChange={(e) => setMasiv(e.target.value)}
            placeholder="Ex: Bucegi / Făgăraș / Retezat"
            maxLength={50}
            data-testid="form-masiv"
          />
        </div>
      </div>

      {/* Selector Dificultate - Segmented Control & Select compatibil */}
      <div className={styles.fieldGroup}>
        <label htmlFor="input-dificultate">
          <span>Grad de Dificultate</span>
        </label>

        {/* Segmented control vizual tactic */}
        <div className={styles.segmentedControl} role="radiogroup" aria-label="Grad de dificultate">
          {DIFICULTATI.map((d) => {
            const isSelected = dificultate === d.value;
            return (
              <button
                type="button"
                key={d.value}
                className={`${styles.segmentedBtn}${isSelected ? ` ${styles.segmentedBtnActive}` : ""}`}
                onClick={() => setDificultate(d.value)}
                role="radio"
                aria-checked={isSelected}
              >
                <span className={styles.segmentedSymbol} aria-hidden="true">{d.symbol}</span>
                <span>{d.label}</span>
              </button>
            );
          })}
        </div>

        {/* Element select nativ pentru verificare automată și accesibilitate */}
        <select
          id="input-dificultate"
          className={styles.tacticalSelect}
          value={dificultate}
          onChange={(e) => setDificultate(e.target.value)}
          data-testid="form-dificultate"
        >
          {DIFICULTATI.map((d) => (
            <option key={d.value} value={d.value}>
              {d.symbol} {d.label} — {d.hint}
            </option>
          ))}
        </select>
      </div>

      {/* Câmp Durată Estimată */}
      <div className={styles.fieldGroup}>
        <label htmlFor="input-durata">
          <span>Durată Estimată</span>
          <span className={styles.optional}>(opțional)</span>
        </label>
        <div className={styles.inputWithIcon}>
          <svg
            className={styles.inputIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <input
            id="input-durata"
            type="text"
            value={durata}
            onChange={(e) => setDurata(e.target.value)}
            placeholder="Ex: 5 — 7 ore"
            maxLength={40}
          />
        </div>
      </div>

      {/* Câmp Echipament Recomandat */}
      <div className={styles.fieldGroup}>
        <label htmlFor="input-echipament">
          <span>Echipament Necesar</span>
          <span className={styles.optional}>(opțional)</span>
        </label>
        <div className={styles.inputWithIcon}>
          <svg
            className={styles.inputIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          <input
            id="input-echipament"
            type="text"
            value={echipament}
            onChange={(e) => setEchipament(e.target.value)}
            placeholder="Ex: Bocanci, trusă prim-ajutor, frontală"
            maxLength={120}
          />
        </div>
      </div>

      {/* Mesaj de eroare */}
      {eroare && (
        <div className={styles.errorBanner} role="alert">
          <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16" aria-hidden="true">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <p className="error" data-testid="form-error">
            {eroare}
          </p>
        </div>
      )}

      {/* Buton Salvare */}
      <button
        type="submit"
        className="btn-rescue-orange"
        disabled={trimite}
        data-testid="form-submit"
      >
        {trimite ? (
          <>
            <span className="loading-spinner-btn" aria-hidden="true"></span>
            <span>Se înregistrează...</span>
          </>
        ) : (
          <>
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            <span>Adaugă în Jurnal</span>
          </>
        )}
      </button>
    </form>
  );
}
