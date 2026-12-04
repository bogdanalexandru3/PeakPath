import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

// GET /masive (lista comună de masive montane, folosită de select-ul din formular)
router.get("/", async (req, res) => {
  const [rows] = await pool.query("SELECT id, nume FROM masive ORDER BY nume");
  res.json(rows);
});

export default router;
