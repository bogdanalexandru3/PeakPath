import { useState } from "react";

const DIFICULTATI = [
  { value: "ușor", label: "Ușor", symbol: "●", hint: "Traseu accesibil" },
  { value: "mediu", label: "Mediu", symbol: "▲", hint: "Diferență de nivel medie" },
  { value: "dificil", label: "Dificil", symbol: "◼", hint: "Creastă / expus" },
];

const TITLU_MAX = 100;

// Formular controlat: state-ul React este sursa de adevăr pentru câmpuri
export default function TraseuForm({ onAdd }) {
  const [titlu, setTitlu] = useState("");
  const [masiv, setMasiv] = useState("");
  const [dificultate, setDificultate] = useState("mediu");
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
        parcurs: false,
      });
      setTitlu("");
      setMasiv("");
      setDificultate("mediu");
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <form className="task-form expedition-form" onSubmit={handleSubmit} noValidate data-testid="form">
      {/* Câmp Titlu cu micro-iconiță de traseu */}
      <div className="input-field-group">
        <label htmlFor="input-titlu">
          <span>Denumire Traseu</span>
          <span className="field-required">*</span>
        </label>
        <div className="input-with-icon">
          <svg
            className="input-icon"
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
      <div className="input-field-group">
        <label htmlFor="input-masiv">
          <span>Masiv Montan</span>
          <span className="field-optional">(opțional)</span>
        </label>
        <div className="input-with-icon">
          <svg
            className="input-icon"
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

      {/* Selector Dificultate - Segmented Control Tactic & Select compatibil */}
      <div className="input-field-group">
        <label htmlFor="input-dificultate">
          <span>Grad de Dificultate</span>
        </label>

        {/* Segmented control vizual tactic */}
        <div className="segmented-control" role="radiogroup" aria-label="Grad de dificultate">
          {DIFICULTATI.map((d) => {
            const isSelected = dificultate === d.value;
            return (
              <button
                type="button"
                key={d.value}
                className={`segmented-btn segmented-${d.value}${isSelected ? " active" : ""}`}
                onClick={() => setDificultate(d.value)}
                role="radio"
                aria-checked={isSelected}
              >
                <span className="segmented-symbol" aria-hidden="true">{d.symbol}</span>
                <span className="segmented-label">{d.label}</span>
              </button>
            );
          })}
        </div>

        {/* Element select nativ pentru verificare automată și accesibilitate */}
        <select
          id="input-dificultate"
          className="tactical-select"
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

      {/* Mesaj de eroare */}
      {eroare && (
        <div className="error-banner" role="alert">
          <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16" aria-hidden="true">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <p className="error" data-testid="form-error">
            {eroare}
          </p>
        </div>
      )}

      {/* Buton Salvare - Rescue Orange CTA cu iconiță */}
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
              className="btn-icon"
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
