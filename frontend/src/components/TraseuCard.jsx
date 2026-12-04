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
      {/* Antet ilustrat cu dealuri domoale, soare și siluetă organică */}
      <div className={styles.cardHeader}>
        <svg className={styles.mountainSvg} viewBox="0 0 280 96" preserveAspectRatio="none" aria-hidden="true">
          <circle cx="232" cy="28" r="13" fill="currentColor" opacity="0.16" />
          <path
            d="M0,74 C55,46 115,82 175,54 C215,36 250,55 280,48 L280,96 L0,96 Z"
            fill="currentColor"
            opacity="0.11"
          />
          <path
            d="M0,84 C70,62 125,88 195,60 C235,44 260,64 280,58 L280,96 L0,96 Z"
            fill="currentColor"
            opacity="0.16"
          />
          <path
            d="M0,74 C55,46 115,82 175,54 C215,36 250,55 280,48"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            opacity="0.32"
          />
        </svg>

        <div className={styles.badgesRow}>
          <div className={styles.leftBadges}>
            <span
              className={`badge badge-${dificultate.className}`}
              title={`Dificultate: ${dificultate.label || dificultate.text} (${dificultate.markText})`}
            >
              <span className="trail-mark-symbol" aria-hidden="true">{dificultate.symbol}</span>
              <span>{dificultate.label || dificultate.text}</span>
            </span>

            {item.masiv_nume && (
              <span className={styles.categorie}>{item.masiv_nume}</span>
            )}
          </div>

          {isDone ? (
            <span className={styles.stampParcurs} aria-label="Status: Parcurs">
              <svg viewBox="0 0 16 16" width="11" height="11" fill="currentColor" aria-hidden="true">
                <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z" />
              </svg>
              <span>Parcurs</span>
            </span>
          ) : (
            <span className={styles.tagPlanificat} aria-label="Status: Planificat">
              <span className={styles.planDot} aria-hidden="true"></span>
              <span>Planificat</span>
            </span>
          )}
        </div>
      </div>

      {/* Corpul cardului */}
      <div className={styles.cardBody}>
        <div className={styles.info}>
          <Link
            to={`/trasee/${item.id}`}
            className={styles.title}
            data-testid="item-link"
            title={`Deschide notițele pentru ${item.titlu}`}
          >
            <span data-testid="item-title">{item.titlu}</span>
          </Link>

          {(item.durata || item.altitudine_max) && (
            <div className={styles.metaList}>
              {item.durata && (
                <span className={styles.metaChip}>
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <polyline points="12 7 12 12 15.5 14" />
                  </svg>
                  <span>{item.durata}</span>
                </span>
              )}

              {item.altitudine_max && (
                <span className={styles.metaChip}>
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                    <path d="M3 20L10 7L15 15L18.5 10L22 20H3Z" strokeLinejoin="round" />
                  </svg>
                  <span>{item.altitudine_max}</span>
                </span>
              )}
            </div>
          )}
        </div>

        {/* Bara de acțiuni inferioară */}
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

          <div className={styles.rightActions}>
            <Link
              to={`/trasee/${item.id}`}
              className={styles.detailsChip}
              title={`Vezi detaliile pentru ${item.titlu}`}
            >
              Detalii
            </Link>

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
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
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
      </div>
    </li>
  );
}
