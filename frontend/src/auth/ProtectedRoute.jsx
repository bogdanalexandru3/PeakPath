import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext.jsx";

// Înconjoară rutele private; trimite la /login și reține pagina cerută
export default function ProtectedRoute() {
  const { user, verificare } = useAuth();
  const location = useLocation();

  if (verificare) {
    return (
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 28px" }}>
        <p className="info">
          <span className="loading-spinner" aria-hidden="true"></span>
          Se verifică sesiunea...
        </p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
