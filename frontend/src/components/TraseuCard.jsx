import { Link } from "react-router-dom";
import { ETICHETE_DIFICULTATE } from "../constants.js";
import styles from "./TraseuCard.module.css";

export default function TraseuCard({ traseu, task, onToggle, onDelete }) {
  const item = traseu || task;
  const dificultateKey = item.dificultate ? item.dificultate.toLowerCase() : "mediu";
  const dificultate = ETICHETE_DIFICULTATE[dificultateKey] || {
    text: item.dificultate || "Mediu",
    className: "mediu",
    symbol: "▲",
    markText: "Marcaj Montan",
  };
  const isDone = Boolean(item.parcurs || item.gata);

  return (
    <li
      className={`card ${styles.card}${isDone ? ` ${styles.done} polaroid-parcurs completed` : ` ${styles.planificat} polaroid-planificat`}`}
      data-testid="item"
      data-id={item.id}
    >
      {/* Zona foto a polaroidului cu ilustrație alpină */}
      <div className={styles.photo}>
        <div className={styles.photoArt} aria-hidden="true">
          <svg className={styles.mountainSvg} viewBox="0 0 220 145" preserveAspectRatio="none">
            <defs>
              <linearGradient id={`skyGrad-${item.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={isDone ? "#0d2b22" : "#261911"} />
                <stop offset="100%" stopColor={isDone ? "#111c1e" : "#141a1f"} />
              </linearGradient>
              <linearGradient id={`ridgeGrad1-${item.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={isDone ? "#10B981" : "#F97316"} stopOpacity="0.45" />
                <stop offset="100%" stopColor="#0B1114" stopOpacity="0.85" />
              </linearGradient>
              <linearGradient id={`ridgeGrad2-${item.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={isDone ? "#059669" : "#C2410C"} stopOpacity="0.75" />
                <stop offset="100%" stopColor="#06090B" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            <rect width="220" height="145" fill={`url(#skyGrad-${item.id})`} />
            <path d="M0,35 Q55,20 110,35 T220,35" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="0.8" />
            <path d="M0,60 Q55,45 110,60 T220,60" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="0.8" />
            <polygon points="0,145 35,70 80,105 135,40 180,90 220,60 220,145" fill={`url(#ridgeGrad1-${item.id})`} />
            <polygon points="0,145 20,110 65,80 105,115 155,55 195,100 220,85 220,145" fill={`url(#ridgeGrad2-${item.id})`} />
          </svg>
        </div>

        {/* Etichete suprapuse pe marginea fotografiei */}
        <div className={styles.photoOverlay}>
          <span
            className={`badge badge-${dificultate.className}`}
            title={`Dificultate: ${dificultate.label || dificultate.text} (${dificultate.markText})`}
          >
            <span className="trail-mark-symbol" aria-hidden="true">{dificultate.symbol}</span>
            <span>{dificultate.label || dificultate.text}</span>
          </span>

          {isDone ? (
            <span className={styles.stampParcurs} aria-label="Status: Parcurs">
              <svg viewBox="0 0 16 16" width="11" height="11" fill="currentColor" aria-hidden="true">
                <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z"/>
              </svg>
              PARCURS
            </span>
          ) : (
            <span className={styles.tagPlanificat} aria-label="Status: În plan">
              PLANIFICAT
            </span>
          )}
        </div>
      </div>

      {/* Zona inferioară ("Chin") */}
      <div className={styles.chin}>
        <div className={styles.info}>
          {/* Titlul a devenit Link în Etapa 8, păstrând verificarea automată pe ambele etape */}
          <Link
            to={`/trasee/${item.id}`}
            className={styles.title}
            data-testid="item-link"
            title={`Deschide detaliile pentru ${item.titlu}`}
          >
            <span data-testid="item-title">{item.titlu}</span>
          </Link>

          <p className={styles.masiv}>
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>{item.masiv || "Munții Carpați"}</span>
          </p>
        </div>

        {/* Zona de acțiuni inferioară */}
        <div className={styles.actionsRow}>
          <label className={styles.toggleLabel} title={isDone ? "Marchează ca neparcurs" : "Marchează ca parcurs"}>
            <input
              type="checkbox"
              checked={isDone}
              onChange={() => onToggle(item.id)}
              data-testid="item-toggle"
              aria-label={`Marchează traseul ${item.titlu} ca ${isDone ? "planificat" : "parcurs"}`}
            />
            <span className={styles.statusText}>{isDone ? "Parcurs" : "Planificat"}</span>
          </label>

          <button
            className={`btn-danger ${styles.deleteBtn}`}
            onClick={() => onDelete(item.id)}
            aria-label={`Șterge traseul ${item.titlu}`}
            data-testid="item-delete"
            title="Șterge din jurnal"
            type="button"
          >
            <svg
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
          </button>
        </div>
      </div>
    </li>
  );
}
