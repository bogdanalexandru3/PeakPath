// Validare pe server: datele de la client nu sunt niciodată de încredere.
export const DIFICULTATI = ["ușor", "mediu", "dificil"];
export const PRIORITATI = DIFICULTATI;

export const TITLU_MAX = 100;
export const MASIV_MAX = 50;
export const DURATA_MAX = 40;
export const ECHIPAMENT_MAX = 120;
export const DESCRIERE_MAX = 2000;
export const EXTRA_TEXT_MAX = 100;

export const DEFAULT_TRASEU = {
  masiv: "Munții Bucegi",
  dificultate: "mediu",
  durata: "4 — 6 ore",
  echipament: "Bocanci de munte, trusă prim-ajutor, apă",
  parcurs: false,
};

// Id-urile din adresă vin ca text; se acceptă doar numere întregi pozitive
export function parseId(value) {
  if (typeof value === "boolean" || Array.isArray(value)) return null;
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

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

  if (body.masiv !== undefined) {
    if (typeof body.masiv !== "string") {
      erori.push("masiv trebuie să fie text");
    } else if (body.masiv.trim().length > MASIV_MAX) {
      erori.push(`masiv are maximum ${MASIV_MAX} de caractere`);
    } else {
      date.masiv = body.masiv.trim() || DEFAULT_TRASEU.masiv;
    }
  } else if (!partial) {
    date.masiv = DEFAULT_TRASEU.masiv;
  }

  if (!partial || body.dificultate !== undefined) {
    const d = body.dificultate ?? DEFAULT_TRASEU.dificultate;
    if (typeof d !== "string" || !DIFICULTATI.includes(d)) {
      erori.push(`dificultate trebuie să fie una din: ${DIFICULTATI.join(", ")}`);
    } else {
      date.dificultate = d;
    }
  }

  if (body.durata !== undefined) {
    if (typeof body.durata !== "string") {
      erori.push("durata trebuie să fie text");
    } else if (body.durata.trim().length > DURATA_MAX) {
      erori.push(`durata are maximum ${DURATA_MAX} de caractere`);
    } else {
      date.durata = body.durata.trim() || DEFAULT_TRASEU.durata;
    }
  } else if (!partial) {
    date.durata = DEFAULT_TRASEU.durata;
  }

  if (body.echipament !== undefined) {
    if (typeof body.echipament !== "string") {
      erori.push("echipament trebuie să fie text");
    } else if (body.echipament.trim().length > ECHIPAMENT_MAX) {
      erori.push(`echipament are maximum ${ECHIPAMENT_MAX} de caractere`);
    } else {
      date.echipament = body.echipament.trim() || DEFAULT_TRASEU.echipament;
    }
  } else if (!partial) {
    date.echipament = DEFAULT_TRASEU.echipament;
  }

  if (body.parcurs !== undefined) {
    if (typeof body.parcurs !== "boolean") {
      erori.push("parcurs trebuie să fie true sau false");
    } else {
      date.parcurs = body.parcurs;
    }
  } else if (!partial) {
    date.parcurs = DEFAULT_TRASEU.parcurs;
  }

  if (body.descriere !== undefined) {
    if (typeof body.descriere !== "string") {
      erori.push("descriere trebuie să fie text");
    } else if (body.descriere.trim().length > DESCRIERE_MAX) {
      erori.push(`descriere are maximum ${DESCRIERE_MAX} de caractere`);
    } else {
      date.descriere = body.descriere.trim();
    }
  }

  for (const camp of ["diferentaNivel", "altitudineMax", "sezonOptim"]) {
    if (body[camp] !== undefined) {
      if (typeof body[camp] !== "string") {
        erori.push(`${camp} trebuie să fie text`);
      } else if (body[camp].trim().length > EXTRA_TEXT_MAX) {
        erori.push(`${camp} are maximum ${EXTRA_TEXT_MAX} de caractere`);
      } else {
        date[camp] = body[camp].trim();
      }
    }
  }

  return { erori, date };
}

export const valideazaTask = valideazaTraseu;

