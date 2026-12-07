import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./Layout.module.css";

function temaInitiala() {
  return "light";
}

function navClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tema, setTema] = useState(temaInitiala);

  useEffect(() => {
    document.documentElement.dataset.theme = tema;
  }, [tema]);

  function handleTema() {
    const nouaTema = tema === "dark" ? "light" : "dark";
    setTema(nouaTema);
    document.documentElement.dataset.theme = nouaTema;
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className={styles.appShell}>
      <header className={styles.header}>
        <div className={styles.inner}>
          <div className={styles.brandGroup}>
            <Link
              to={user ? "/" : "/login"}
              className={styles.brandLink}
              title="PeakPath — Pagina principală"
            >
              <span className={styles.logoMark} aria-hidden="true">
                <svg
                  className={styles.logoIcon}
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 25L13.5 8L19 17L23 11.5L28 25H4Z"
                    stroke="currentColor"
                    strokeWidth="2.3"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M13.5 8L16.5 13.5M23 11.5L25 15.5"
                    stroke="var(--accent-orange)"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className={styles.brandTextWrap}>
                <span className={styles.logoText}>PeakPath</span>
                <span className={styles.brandTag}>Jurnal Alpin</span>
              </span>
            </Link>
          </div>

          <div className={styles.controls}>
            {/* Navigație cu stare de autentificare, data-testid="nav" și data-testid="logout" */}
            <nav className={styles.nav} data-testid="nav" aria-label="Navigație principală">
              {user && (
                <NavLink to="/" end className={navClass}>
                  <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                    <path d="M3 16L8.5 6L12.5 12L15 8.5L17.5 16H3Z" strokeLinejoin="round" />
                  </svg>
                  <span>Trasee</span>
                </NavLink>
              )}
              <NavLink to="/despre" className={navClass}>
                <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                  <circle cx="10" cy="10" r="7.2" />
                  <path d="M10 9v4.5M10 6.5h.01" strokeLinecap="round" />
                </svg>
                <span>Despre</span>
              </NavLink>
              {user ? (
                <>
                  <span className={styles.user}>{user.nume}</span>
                  <button
                    type="button"
                    className={styles.logout}
                    onClick={handleLogout}
                    data-testid="logout"
                  >
                    Ieșire
                  </button>
                </>
              ) : (
                <>
                  <NavLink to="/login" className={navClass}>
                    Autentificare
                  </NavLink>
                  <NavLink to="/register" className={navClass}>
                    Cont nou
                  </NavLink>
                </>
              )}
            </nav>

            {/* Comutator de temă */}
            <button
              className={styles.themeToggle}
              onClick={handleTema}
              aria-pressed={tema === "dark"}
              title="Comută tema vizuală"
              type="button"
            >
              <span className={styles.themeToggleIcon} aria-hidden="true">
                {tema === "dark" ? (
                  <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.9">
                    <circle cx="10" cy="10" r="3.8" />
                    <path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M15.3 4.7l-1.4 1.4M6.1 13.9l-1.4 1.4" strokeLinecap="round" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.9">
                    <path d="M17.1 11.9A7.2 7.2 0 0 1 8.1 2.9a7.2 7.2 0 1 0 9 9z" strokeLinejoin="round" />
                  </svg>
                )}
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
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <span className={styles.footerDot} aria-hidden="true"></span>
            <strong>PeakPath</strong>
            <span>— Jurnal de Expediție Montană</span>
          </div>
          <p className={styles.footerMeta}>
            JWT Auth · MariaDB 11.4 · Express 5 REST API · React 19 · Proiect Tehnologii Web
          </p>
        </div>
      </footer>
    </div>
  );
}
