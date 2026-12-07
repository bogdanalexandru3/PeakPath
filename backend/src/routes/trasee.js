import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaTraseu } from "../validation.js";

const router = Router();

// Regula de proprietate: fiecare interogare filtrează după req.user.id,
// adică după id-ul din token, niciodată după un user_id trimis de client.

// JOIN cu masive, ca răspunsul să conțină și numele masivului montan
const SELECT_TRASEU = `
  SELECT t.id, t.titlu, t.parcurs, t.dificultate, t.masiv_id,
         m.nume AS masiv_nume, t.durata, t.diferenta_nivel,
         t.altitudine_max, t.sezon_optim, t.echipament, t.descriere,
         t.created_at
  FROM trasee t
  LEFT JOIN masive m ON m.id = t.masiv_id
`;

// MariaDB întoarce BOOLEAN ca 0 sau 1
function mapTraseu(row) {
  return { ...row, parcurs: Boolean(row.parcurs) };
}

async function getTraseu(id, userId) {
  const [rows] = await pool.query(
    `${SELECT_TRASEU} WHERE t.id = ? AND t.user_id = ?`,
    [id, userId]
  );
  return rows.length ? mapTraseu(rows[0]) : null;
}

// Validează :id și încarcă elementul, sau răspunde cu 400 / 404
async function loadTraseu(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return null;
  }
  const traseu = await getTraseu(id, req.user.id);
  if (!traseu) {
    res.status(404).json({ error: "Traseul nu există" });
    return null;
  }
  return traseu;
}

// GET /trasee
router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_TRASEU} WHERE t.user_id = ? ORDER BY t.parcurs ASC, t.created_at DESC, t.id DESC`,
    [req.user.id]
  );
  res.json(rows.map(mapTraseu));
});

// GET /trasee/:id
router.get("/:id", async (req, res) => {
  const traseu = await loadTraseu(req, res);
  if (traseu) res.json(traseu);
});

// POST /trasee
router.post("/", async (req, res) => {
  const { erori, date } = valideazaTraseu(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  // Semnele de întrebare țin datele în afara textului SQL: fără SQL injection
  const [result] = await pool.query(
    `INSERT INTO trasee (
       user_id, masiv_id, titlu, parcurs, dificultate,
       durata, diferenta_nivel, altitudine_max, sezon_optim, echipament, descriere
     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      req.user.id,
      date.masiv_id,
      date.titlu,
      date.parcurs,
      date.dificultate,
      date.durata ?? null,
      date.diferenta_nivel ?? null,
      date.altitudine_max ?? null,
      date.sezon_optim ?? null,
      date.echipament ?? null,
      date.descriere ?? null,
    ]
  );
  res.status(201).json(await getTraseu(result.insertId, req.user.id));
});

// PATCH /trasee/:id (modificare parțială)
router.patch("/:id", async (req, res) => {
  const traseu = await loadTraseu(req, res);
  if (!traseu) return;

  const { erori, date } = valideazaTraseu(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const coloane = Object.keys(date); // doar câmpurile acceptate de valideazaTraseu
  if (coloane.length === 0) {
    return res.status(400).json({ error: "Nimic de actualizat" });
  }

  const set = coloane.map((col) => `${col} = ?`).join(", ");
  await pool.query(
    `UPDATE trasee SET ${set} WHERE id = ? AND user_id = ?`,
    [...coloane.map((col) => date[col]), traseu.id, req.user.id]
  );
  res.json(await getTraseu(traseu.id, req.user.id));
});

// DELETE /trasee/:id
router.delete("/:id", async (req, res) => {
  const traseu = await loadTraseu(req, res);
  if (!traseu) return;

  await pool.query("DELETE FROM trasee WHERE id = ? AND user_id = ?", [
    traseu.id,
    req.user.id,
  ]);
  res.status(204).end();
});

export default router;
