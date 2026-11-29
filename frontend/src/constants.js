

export const DIFICULTATI = [
  { value: "ușor", label: "Ușor", symbol: "●", hint: "Traseu accesibil", className: "usor", markText: "Punct Albastru" },
  { value: "mediu", label: "Mediu", symbol: "▲", hint: "Diferență de nivel medie", className: "mediu", markText: "Triunghi Galben" },
  { value: "dificil", label: "Dificil", symbol: "◼", hint: "Creastă / expus", className: "dificil", markText: "Bandă Roșie" },
];

export const ETICHETE_DIFICULTATE = Object.fromEntries(
  DIFICULTATI.map((d) => [d.value, d])
);

export const TITLU_MAX = 100;


export const PRIORITATI = DIFICULTATI.map((d) => ({
  value: d.value,
  label: d.label,
}));

export const ETICHETE_PRIORITATE = Object.fromEntries(
  DIFICULTATI.map((d) => [d.value, d.label])
);
