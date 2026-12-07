import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./AuthForm.module.css";

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [parola, setParola] = useState("");
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  // Pagina pe care utilizatorul a încercat să o deschidă înainte de redirecționare
  const destinatie = location.state?.from?.pathname || "/";

  if (user) return <Navigate to={destinatie} replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !parola) {
      setEroare("Completează email-ul și parola.");
      return;
    }

    setEroare("");
    setTrimite(true);
    try {
      await login(email.trim(), parola);
      navigate(destinatie, { replace: true });
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <div className={styles.page}>
      <section className={`panel ${styles.wrap}`}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>PEAKPATH · ACCES JURNAL</span>
          <h2>Autentificare</h2>
          <p className={styles.subtitle}>
            Intră în cont pentru a-ți accesa lista personală de trasee montane.
          </p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <label>
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              placeholder="ana@peakpath.local"
              data-testid="login-email"
            />
          </label>

          <label>
            <span>Parolă</span>
            <input
              type="password"
              value={parola}
              onChange={(e) => setParola(e.target.value)}
              autoComplete="current-password"
              placeholder="••••••••"
              data-testid="login-password"
            />
          </label>

          {eroare && (
            <p className="error" data-testid="login-error">
              {eroare}
            </p>
          )}

          <button
            type="submit"
            className={`btn ${styles.submitBtn}`}
            disabled={trimite}
            data-testid="login-submit"
          >
            {trimite ? "Se verifică..." : "Intră în cont"}
          </button>
        </form>

        <p className={styles.alt}>
          Nu ai cont? <Link to="/register">Creează unul</Link>
        </p>

        <div className={styles.demo}>
          <p>
            <strong>Demo Ana:</strong> <code>ana@peakpath.local</code> /{" "}
            <code>parola123</code>
          </p>
          <p>
            <strong>Demo Bogdan:</strong> <code>bogdan@peakpath.local</code> /{" "}
            <code>parola123</code>
          </p>
        </div>
      </section>
    </div>
  );
}
