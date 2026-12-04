import { useState } from "react";
import { DIFICULTATI, TITLU_MAX } from "../constants.js";
import styles from "./TraseuForm.module.css";

const GOL = {
  titlu: "",
  dificultate: "mediu",
  masiv_id: null,
  parcurs: false,
  durata: "",
  echipament: "",
  diferenta_nivel: "",
  altitudine_max: "",
  sezon_optim: "",
  descriere: "",
};

// Folosit și la adăugare (pagina cu lista), și la editare (pagina de detaliu).
export default function TraseuForm({
  masive = [],
  initial = GOL,
  onSubmit,
  submitLabel = "Adaugă în Jurnal",
  resetDupaSalvare = true,
  arataStatus = false,
  arataDetaliiExtra = false,
}) {
  const [titlu, setTitlu] = useState(initial.titlu ?? "");
  const [dificultate, setDificultate] = useState(initial.dificultate ?? "mediu");
  const [masivId, setMasivId] = useState(initial.masiv_id ?? null);
  const [parcurs, setParcurs] = useState(Boolean(initial.parcurs));
  const [durata, setDurata] = useState(initial.durata ?? "");
  const [echipament, setEchipament] = useState(initial.echipament ?? "");
  const [diferentaNivel, setDiferentaNivel] = useState(initial.diferenta_nivel ?? "");
  const [altitudineMax, setAltitudineMax] = useState(initial.altitudine_max ?? "");
  const [sezonOptim, setSezonOptim] = useState(initial.sezon_optim ?? "");
  const [descriere, setDescriere] = useState(initial.descriere ?? "");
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
      const payload = {
        titlu: titlu.trim(),
        dificultate,
        masiv_id: masivId,
        parcurs,
        durata: durata.trim() || null,
        echipament: echipament.trim() || null,
      };

      if (arataDetaliiExtra) {
        payload.diferenta_nivel = diferentaNivel.trim() || null;
        payload.altitudine_max = altitudineMax.trim() || null;
        payload.sezon_optim = sezonOptim.trim() || null;
        payload.descriere = descriere.trim() || null;
      }

      await onSubmit(payload);

      if (resetDupaSalvare) {
        setTitlu(GOL.titlu);
        setDificultate(GOL.dificultate);
        setMasivId(GOL.masiv_id);
        setParcurs(GOL.parcurs);
        setDurata(GOL.durata);
        setEchipament(GOL.echipament);
        setDiferentaNivel(GOL.diferenta_nivel);
        setAltitudineMax(GOL.altitudine_max);
        setSezonOptim(GOL.sezon_optim);
        setDescriere(GOL.descriere);
      }
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <form className={`task-form ${styles.form}`} onSubmit={handleSubmit} noValidate data-testid="form">
      {/* Câmp Titlu */}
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

      {/* Selector Dificultate - Segmented Control & Select compatibil */}
      <div className={styles.fieldGroup}>
        <label htmlFor="input-dificultate">
          <span>Grad de Dificultate</span>
        </label>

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

      {/* Selector Masiv Montan (Categorie din tabela masive) */}
      <div className={styles.fieldGroup}>
        <label htmlFor="input-masiv">
          <span>Masiv Montan</span>
          <span className={styles.optional}>(categorie)</span>
        </label>
        {/* valorile din select sunt text; se convertesc înapoi în număr sau null */}
        <select
          id="input-masiv"
          className={styles.tacticalSelect}
          value={masivId ?? ""}
          onChange={(e) =>
            setMasivId(e.target.value === "" ? null : Number(e.target.value))
          }
          data-testid="form-masiv_id"
        >
          <option value="">Fără masiv</option>
          {masive.map((m) => (
            <option key={m.id} value={m.id}>
              {m.nume}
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
            maxLength={255}
          />
        </div>
      </div>

      {/* Câmpuri tehnice suplimentare afișate în modul de editare din pagina de detaliu */}
      {arataDetaliiExtra && (
        <div className={styles.extraFields}>
          <div className={styles.extraGrid}>
            <div className={styles.fieldGroup}>
              <label htmlFor="input-diferenta-nivel">
                <span>Diferență de Nivel</span>
                <span className={styles.optional}>(opțional)</span>
              </label>
              <input
                id="input-diferenta-nivel"
                className={styles.plainInput}
                type="text"
                value={diferentaNivel}
                onChange={(e) => setDiferentaNivel(e.target.value)}
                placeholder="Ex: +1200 m / -1200 m"
                maxLength={100}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="input-altitudine-max">
                <span>Altitudine Maximă</span>
                <span className={styles.optional}>(opțional)</span>
              </label>
              <input
                id="input-altitudine-max"
                className={styles.plainInput}
                type="text"
                value={altitudineMax}
                onChange={(e) => setAltitudineMax(e.target.value)}
                placeholder="Ex: 2544 m (Vf. Moldoveanu)"
                maxLength={100}
              />
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="input-sezon-optim">
              <span>Sezon Optim</span>
              <span className={styles.optional}>(opțional)</span>
            </label>
            <input
              id="input-sezon-optim"
              className={styles.plainInput}
              type="text"
              value={sezonOptim}
              onChange={(e) => setSezonOptim(e.target.value)}
              placeholder="Ex: Iulie — Octombrie"
              maxLength={100}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="input-descriere">
              <span>Descriere & Note de Traseu</span>
              <span className={styles.optional}>(opțional)</span>
            </label>
            <textarea
              id="input-descriere"
              className={styles.textarea}
              value={descriere}
              onChange={(e) => setDescriere(e.target.value)}
              placeholder="Note despre traseu, pasaje cheie, puncte de belvedere..."
              maxLength={2000}
            />
          </div>
        </div>
      )}

      {/* Bifa de finalizare (afișată doar la editare pe pagina de detaliu) */}
      {arataStatus && (
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={parcurs}
            onChange={(e) => setParcurs(e.target.checked)}
            data-testid="form-parcurs"
          />
          <span>Finalizat (Traseu parcurs)</span>
        </label>
      )}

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
            <span>Se salvează...</span>
          </>
        ) : (
          <span>{submitLabel}</span>
        )}
      </button>
    </form>
  );
}
