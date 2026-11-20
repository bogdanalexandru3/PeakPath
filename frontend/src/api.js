// Toate cererile HTTP stau aici; componentele nu apelează fetch direct.
// ADAPT: se schimbă "tasks" cu resursa temei proprii ("trasee").
export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

// Funcție comună: trimite JSON și aruncă eroare dacă răspunsul nu este 2xx
async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  if (!res.ok) {
    throw new Error(`Eroare server: ${res.status}`);
  }
  // 204 No Content nu are corp
  return res.status === 204 ? null : res.json();
}

export function fetchTrasee() {
  return request("/trasee");
}

export function fetchTraseu(id) {
  return request(`/trasee/${id}`);
}

export function createTraseu(traseu) {
  return request("/trasee", { method: "POST", body: JSON.stringify(traseu) });
}

export function updateTraseu(id, changes) {
  return request(`/trasee/${id}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export function deleteTraseu(id) {
  return request(`/trasee/${id}`, { method: "DELETE" });
}

// Aliasuri compatibile
export const fetchTasks = fetchTrasee;
export const fetchTask = fetchTraseu;
export const createTask = createTraseu;
export const updateTask = updateTraseu;
export const deleteTask = deleteTraseu;
