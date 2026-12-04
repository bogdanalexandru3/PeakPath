// Validare pe server: datele de la client nu sunt niciodată de încredere.
export const DIFICULTATI = ["ușor", "mediu", "dificil"];
export const PRIORITATI = DIFICULTATI;

export const TITLU_MAX = 100;
export const DURATA_MAX = 40;
export const ECHIPAMENT_MAX = 255;
export const DESCRIERE_MAX = 2000;
export const EXTRA_TEXT_MAX = 100;

// partial = true pentru PATCH (se verifică doar câmpurile trimise)
export function valideazaTraseu(body, { partial = false } = {}) {
  const erori = [];
  const date = {};

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { erori: ["Datele trimise sunt invalide"], date };
  }

  if (!partial || body.titlu !== undefined) {
    if (typeof body.titlu !== "string" || body.titlu.trim() === "") {
      erori.push("titlu este obligatoriu");
    } else if (body.titlu.trim().length > TITLU_MAX) {
      erori.push(`titlu are maximum ${TITLU_MAX} de caractere`);
    } else {
      date.titlu = body.titlu.trim();
    }
  }

  if (!partial || body.dificultate !== undefined) {
    const d = body.dificultate ?? "mediu";
    if (typeof d !== "string" || !DIFICULTATI.includes(d)) {
      erori.push(`dificultate trebuie să fie una din: ${DIFICULTATI.join(", ")}`);
    } else {
      date.dificultate = d;
    }
  }

  if (body.parcurs !== undefined) {
    if (typeof body.parcurs !== "boolean") {
      erori.push("parcurs trebuie să fie true sau false");
    } else {
      date.parcurs = body.parcurs;
    }
  } else if (!partial) {
    date.parcurs = false;
  }

  // null sau lipsă înseamnă fără masiv (categorie)
  if (!partial || body.masiv_id !== undefined) {
    const m = body.masiv_id ?? null;
    if (m !== null && (!Number.isInteger(m) || m <= 0)) {
      erori.push("masiv_id trebuie să fie un id valid sau null");
    } else {
      date.masiv_id = m;
    }
  }

  // Câmpuri opționale specifice domeniului PeakPath
  const campuriOptionale = [
    ["durata", DURATA_MAX],
    ["echipament", ECHIPAMENT_MAX],
    ["descriere", DESCRIERE_MAX],
    ["diferenta_nivel", EXTRA_TEXT_MAX],
    ["altitudine_max", EXTRA_TEXT_MAX],
    ["sezon_optim", EXTRA_TEXT_MAX],
  ];

  for (const [camp, maxLen] of campuriOptionale) {
    if (body[camp] !== undefined) {
      if (body[camp] === null) {
        date[camp] = null;
      } else if (typeof body[camp] !== "string") {
        erori.push(`${camp} trebuie să fie text sau null`);
      } else if (body[camp].trim().length > maxLen) {
        erori.push(`${camp} are maximum ${maxLen} de caractere`);
      } else {
        date[camp] = body[camp].trim() || null;
      }
    }
  }

  return { erori, date };
}

export const valideazaTask = valideazaTraseu;

// Id-urile din adresă vin ca text; se acceptă doar numere întregi pozitive
export function parseId(value) {
  if (typeof value === "boolean" || Array.isArray(value)) return null;
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}
