import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./AuthForm.module.css";

const PAROLA_MIN = 8;

export default function RegisterPage() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [nume, setNume] = useState("");
  const [email, setEmail] = useState("");
  const [parola, setParola] = useState("");
  const [confirmare, setConfirmare] = useState("");
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  if (user) return <Navigate to="/" replace />;

  function valideaza() {
    if (!nume.trim()) return "Numele este obligatoriu.";
    if (!email.trim().includes("@")) return "Email invalid.";
    if (parola.length < PAROLA_MIN) {
      return `Parola trebuie să aibă minimum ${PAROLA_MIN} caractere.`;
    }
    if (parola !== confirmare) return "Parolele nu coincid.";
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const mesaj = valideaza();
    if (mesaj) {
      setEroare(mesaj);
      return;
    }

    setEroare("");
    setTrimite(true);
    try {
      await register(nume.trim(), email.trim(), parola);
      navigate("/", { replace: true });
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
          <span className={styles.eyebrow}>PEAKPATH · DRUMEȚ NOU</span>
          <h2>Cont nou</h2>
          <p className={styles.subtitle}>
            Creează-ți un cont propriu pentru a-ți planifica expedițiile montane.
          </p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <label>
            <span>Nume</span>
            <input
              type="text"
              value={nume}
              onChange={(e) => setNume(e.target.value)}
              autoComplete="name"
              placeholder="Ex: Maria Pop"
            />
          </label>

          <label>
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              placeholder="maria@peakpath.local"
            />
          </label>

          <label>
            <span>Parolă</span>
            <input
              type="password"
              value={parola}
              onChange={(e) => setParola(e.target.value)}
              autoComplete="new-password"
              placeholder="Minim 8 caractere"
            />
          </label>

          <label>
            <span>Confirmă parola</span>
            <input
              type="password"
              value={confirmare}
              onChange={(e) => setConfirmare(e.target.value)}
              autoComplete="new-password"
              placeholder="Repetă parola"
            />
          </label>

          {eroare && <p className="error">{eroare}</p>}

          <button type="submit" className={`btn ${styles.submitBtn}`} disabled={trimite}>
            {trimite ? "Se creează..." : "Creează cont"}
          </button>
        </form>

        <p className={styles.alt}>
          Ai deja cont? <Link to="/login">Autentifică-te</Link>
        </p>
      </section>
    </div>
  );
}
