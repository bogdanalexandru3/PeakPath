import { useEffect, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import styles from "./Layout.module.css";

function temaInitiala() {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function navClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

export default function Layout() {
  const [tema, setTema] = useState(temaInitiala);

  useEffect(() => {
    document.documentElement.dataset.theme = tema;
  }, [tema]);

  function handleTema() {
    const nouaTema = tema === "dark" ? "light" : "dark";
    setTema(nouaTema);
    document.documentElement.dataset.theme = nouaTema;
  }

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <div className={styles.brandGroup}>
            <Link to="/" className={styles.brandLink} title="PeakPath — Pagina principală">
              {/* Pictogramă creastă montană minimalistă */}
              <svg
                className={styles.logoIcon}
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M3 26L13.5 8L19 17L23 11L29 26H3Z"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M13.5 8L16.5 13.5M23 11L25 15.5"
                  stroke="var(--accent-orange)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M10 26L13.5 19L17 26"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  opacity="0.5"
                />
              </svg>
              <span className={styles.logoText}>PEAKPATH</span>
            </Link>
          </div>

          <div className={styles.controls}>
            {/* Navigație conform Etapa 8: marcaj automat NavLink și data-testid="nav" */}
            <nav className={styles.nav} data-testid="nav" aria-label="Navigație principală">
              <NavLink to="/" end className={navClass}>
                Trasee
              </NavLink>
              <NavLink to="/despre" className={navClass}>
                Despre
              </NavLink>
            </nav>

            {/* Comutator elegant de temă */}
            <button
              className={styles.themeToggle}
              onClick={handleTema}
              aria-pressed={tema === "dark"}
              title="Comută tema vizuală"
              type="button"
            >
              <span className={styles.themeToggleIcon} aria-hidden="true">
                {tema === "dark" ? "☀️" : "🌙"}
              </span>
              <span>{tema === "dark" ? "Mod luminos" : "Mod întunecat"}</span>
            </button>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <p>
          <strong>PeakPath</strong> — Jurnal de Expediție Montană · Proiect Tehnologii Web
        </p>
      </footer>
    </>
  );
}
