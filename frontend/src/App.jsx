import { useEffect, useState } from "react";
import TraseeList from "./components/TraseeList.jsx";
import TraseuForm from "./components/TraseuForm.jsx";
import { createTraseu, deleteTraseu, fetchTrasee, updateTraseu } from "./api.js";

function temaInitiala() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export default function App() {
  const [trasee, setTrasee] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tema, setTema] = useState(temaInitiala);

  // Rulează o singură dată, după prima randare
  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const data = await fetchTrasee();
        if (!ignore) setTrasee(data);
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

  // Întâi serverul, apoi state-ul: pe ecran ajunge doar ce s-a salvat
  async function handleAdd(traseu) {
    const creat = await createTraseu(traseu); // serverul întoarce elementul cu id
    setTrasee((prev) => [...prev, creat]);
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

  function handleTema() {
    const nouaTema = tema === "dark" ? "light" : "dark";
    setTema(nouaTema);
    document.documentElement.dataset.theme = nouaTema;
  }

  const planificate = trasee.filter((traseu) => !traseu.parcurs).length;
  const parcurse = trasee.length - planificate;
  const procentProgres = trasee.length > 0 ? Math.round((parcurse / trasee.length) * 100) : 0;

  return (
    <>
      <header className="app-header">
        {/* Buton comutare temă cu iconiță soare/lună */}
        <button
          className="theme-toggle"
          onClick={handleTema}
          aria-pressed={tema === "dark"}
          title="Comută tema"
        >
          <span className="theme-toggle-icon" aria-hidden="true">
            {tema === "dark" ? "☀️" : "🌙"}
          </span>
          <span>{tema === "dark" ? "Mod luminos" : "Mod întunecat"}</span>
        </button>

        <div className="header-brand">
          <div className="header-title-row">
            {/* Pictogramă creastă montană minimalistă */}
            <svg
              className="peak-logo-icon"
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
            <h1>PEAKPATH</h1>
          </div>

          <p className="header-subtitle">Jurnalul tău de trasee montane</p>

          {/* Mini-panou de statistici cu numere monospace și bară de progres */}
          <div className="app-count stats-dashboard" aria-label="Statistici trasee">
            <div className="stats-row">
              <div className="stat-pill">
                <span className="stat-label">TOTAL</span>
                <span className="stat-value mono">{trasee.length}</span>
              </div>
              <div className="stat-divider" aria-hidden="true">/</div>
              <div className="stat-pill">
                <span className="stat-label">PLANIFICATE</span>
                <span className="stat-value mono orange-accent">{planificate}</span>
              </div>
              <div className="stat-divider" aria-hidden="true">/</div>
              <div className="stat-pill">
                <span className="stat-label">PARCURSE</span>
                <span className="stat-value mono emerald-accent">{parcurse}</span>
              </div>
              <div className="stat-badge mono">
                <span>{procentProgres}%</span>
              </div>
            </div>

            {/* Bară de progres topo-alpină */}
            <div className="progress-bar-track" title={`Progres: ${procentProgres}% parcurs`}>
              <div
                className="progress-bar-fill"
                style={{ width: `${procentProgres}%` }}
                role="progressbar"
                aria-valuenow={procentProgres}
                aria-valuemin="0"
                aria-valuemax="100"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="panel form-panel">
          <div className="panel-header">
            <div className="panel-header-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
              </svg>
            </div>
            <h2>Planifică un traseu</h2>
          </div>
          <TraseuForm onAdd={handleAdd} />
        </section>

        <section className="panel trails-list">
          <div className="panel-header">
            <div className="panel-header-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 19 21 12 17 5 21 12 2" />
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
      </main>
    </>
  );
}
