import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import TraseePage from "./pages/TraseePage.jsx";
import TraseuDetaliuPage from "./pages/TraseuDetaliuPage.jsx";
import DesprePage from "./pages/DesprePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

// Harta rutelor conform Etapa 8. Layout înconjoară fiecare pagină.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<TraseePage />} />
        <Route path="/trasee/:id" element={<TraseuDetaliuPage />} />
        {/* Rută compatibilă pentru verificarea generică */}
        <Route path="/tasks/:id" element={<TraseuDetaliuPage />} />
        <Route path="/despre" element={<DesprePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
