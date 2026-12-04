export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

async function request(path, options = {}) {
  const headers = { ...options.headers };
  if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    // API-ul propriu răspunde cu { error: "..." }
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Eroare server: ${res.status}`);
  }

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

export function fetchMasive() {
  return request("/masive");
}

export const fetchTasks = fetchTrasee;
export const fetchTask = fetchTraseu;
export const createTask = createTraseu;
export const updateTask = updateTraseu;
export const deleteTask = deleteTraseu;
export const fetchCategorii = fetchMasive;
