# Jurnal AI - Etapa 9

## Scopul Etapei 9
Înlocuirea serverului mock `json-server` cu un backend propriu construit în Node.js și Express 5, organizat cu `Router`, validare pe server (listă albă de câmpuri), tratare centralizată a erorilor, configurare CORS și conectarea frontendului React prin `frontend/src/api.js`.

## Tool AI folosit
- Google Antigravity (Gemini)

## Fișiere principale create sau modificate
### Create în `backend/`:
- `backend/package.json` și `backend/package-lock.json` — configurare proiect ES Modules (`"type": "module"`), scripturi `start` și `dev` (`node --watch src/server.js`), dependențe `express` (`^5.2.1`) și `cors` (`^2.8.6`).
- `backend/.env.example` — variabilele `PORT=3001` și `CORS_ORIGIN=http://localhost:5173`.
- `backend/.gitignore` — excluderea `node_modules` și `.env`, păstrând `package-lock.json` în repository pentru `npm ci`.
- `backend/src/server.js` — citirea `PORT` și pornirea serverului HTTP.
- `backend/src/app.js` — configurarea aplicației Express în ordinea: `cors()`, `express.json()`, `GET /health`, `/trasee` router, catch-all 404 și middleware-ul de erori cu 4 parametri.
- `backend/src/validation.js` — funcțiile `parseId` (numere întregi pozitive) și `valideazaTraseu` (validare pentru `POST` și `PATCH` parțial, listă albă de câmpuri, valori admise pentru `dificultate`: `ușor`, `mediu`, `dificil`).
- `backend/src/routes/trasee.js` — inițializarea în memorie a celor 19 trasee montane din PeakPath (`nextId = 20`) și implementarea celor 5 operații REST (`GET /trasee`, `GET /trasee/:id`, `POST /trasee`, `PATCH /trasee/:id`, `DELETE /trasee/:id`).

### Modificate / șterse în `frontend/`:
- `frontend/src/api.js` — citirea mesajului `body.error` din răspunsurile de eroare JSON ale serverului cu fallback la `Eroare server: ${res.status}` și trimiterea antetului `Content-Type: application/json` doar pentru cererile cu corp.
- `frontend/package.json` și `frontend/package-lock.json` — eliminarea scriptului `api` și a dependenței `json-server`.
- `frontend/db.json` — șters (datele sunt acum gestionate de backend în memorie).
- `frontend/src/index.css`, `frontend/src/components/Layout.jsx`, `frontend/src/components/Layout.module.css`, `frontend/src/components/TraseuCard.jsx`, `frontend/src/components/TraseuCard.module.css`, `frontend/src/components/TraseeList.jsx`, `frontend/src/components/TraseeList.module.css`, `frontend/src/components/TraseuForm.module.css`, `frontend/src/pages/TraseePage.jsx`, `frontend/src/pages/TraseePage.module.css`, `frontend/src/pages/TraseuDetaliuPage.jsx`, `frontend/src/pages/TraseuDetaliuPage.module.css`, `frontend/src/pages/DesprePage.jsx`, `frontend/src/pages/DesprePage.module.css`, `frontend/src/pages/NotFoundPage.jsx`, `frontend/src/pages/NotFoundPage.module.css` — redesign complet al interfeței într-un stil modern, aerisit și profesional inspirat de Marker.io (fundaluri neutre luminoase, carduri în grilă responsive cu colțuri rotunjite moderate și umbre fine, accente verde/teal și portocaliu alpin, iconografie SVG inline), păstrând tema montană PeakPath, CSS Modules, modul light/dark și toate atributele `data-testid`.

## Decizii importante
- Separarea `app.js` de `server.js` permite importarea aplicației Express în teste fără a ocupa portul `3001`.
- Validarea prin listă albă în `valideazaTraseu` ignoră orice proprietate necunoscută sau `id` trimis de client și aplică valori implicite doar la `POST` (`partial: false`), păstrând câmpurile neincluse intacte la `PATCH` (`partial: true`).

## Comenzi de testare folosite
```powershell
cd backend; npm ci
cd frontend; npm run lint; npm run build
curl.exe -s -w " -> %{http_code}`n" http://localhost:3001/health
curl.exe -s -w " -> %{http_code}`n" http://localhost:3001/trasee
curl.exe -s -w " -> %{http_code}`n" http://localhost:3001/trasee/1
'{"titlu":"Traseu test","masiv":"Bucegi","dificultate":"mediu","parcurs":false}' | curl.exe -s -w " -> %{http_code}`n" -X POST http://localhost:3001/trasee -H "Content-Type: application/json" -d "@-"
'{"titlu":""}' | curl.exe -s -w " -> %{http_code}`n" -X POST http://localhost:3001/trasee -H "Content-Type: application/json" -d "@-"
'{}' | curl.exe -s -w " -> %{http_code}`n" -X POST http://localhost:3001/trasee -H "Content-Type: application/json" -d "@-"
'{"parcurs":true,"titlu":"Traseu test actualizat"}' | curl.exe -s -w " -> %{http_code}`n" -X PATCH http://localhost:3001/trasee/20 -H "Content-Type: application/json" -d "@-"
curl.exe -s -w " -> %{http_code}`n" -X DELETE http://localhost:3001/trasee/20
curl.exe -s -w " -> %{http_code}`n" http://localhost:3001/trasee/20
curl.exe -s -w " -> %{http_code}`n" http://localhost:3001/trasee/abc
curl.exe -s -w " -> %{http_code}`n" http://localhost:3001/ruta-inexistenta
curl.exe -s -I -H "Origin: http://localhost:5173" http://localhost:3001/trasee
```

## Rezultatele testelor efectuate
- `npm ci` în `backend/`: instalare curată (0 vulnerabilități).
- `npm run lint` și `npm run build` în `frontend/`: 0 erori, 0 avertismente.
- `GET /health` -> `200` (`{"status":"ok"}`).
- `GET /trasee` -> `200` (lista celor 19 trasee inițiale).
- `GET /trasee/1` -> `200` (obiectul traseului #1).
- `POST /trasee` valid (cu valorile sample din `tw.json`) -> `201` (creat cu `id: 20`).
- `POST /trasee` cu titlu gol sau obiect gol -> `400` (`{"error":"titlu este obligatoriu"}`).
- `PATCH /trasee/20` valid -> `200` (obiectul actualizat parțial).
- `DELETE /trasee/20` -> `204` fără corp.
- `GET /trasee/20` după ștergere -> `404` (`{"error":"Traseul nu există"}`).
- `GET /trasee/abc` -> `400` (`{"error":"ID invalid"}`).
- `GET /ruta-inexistenta` -> `404` (`{"error":"Ruta nu există"}`).
- Verificare CORS pentru originea `http://localhost:5173` -> antetul `Access-Control-Allow-Origin: http://localhost:5173` este prezent.

## Limitări cunoscute
- Datele backendului sunt păstrate exclusiv în memoria procesului Node.js (`let trasee = [...]` în `backend/src/routes/trasee.js`) și se resetează la valorile inițiale la fiecare repornire a serverului. Persistența în MariaDB urmează în Etapa 10.
- Cerința `S9-R7` (publicarea commit-ului pe GitHub) nu a fost marcată ca finalizată, deoarece modificările sunt păstrate local pentru verificare înainte de `git commit` și `git push`.
