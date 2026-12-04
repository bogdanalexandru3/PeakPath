# Jurnal AI - Etapa 10

## Scopul Etapei 10
Migrarea datelor din memoria serverului Express într-o bază de date relațională **MariaDB 11.4** rulată în Docker Compose, cu schemă în 3 tabele (`users`, `masive`, `trasee`), chei primare și chei străine, tipuri `ENUM` și `BOOLEAN`, pool de conexiuni `mysql2/promise` configurat prin `.env`, interogări SQL parametrizate (protecție împotriva SQL injection), `LEFT JOIN` pentru numele masivului montan și CRUD complet din interfață prin refolosirea formularului `TraseuForm` atât la adăugare, cât și la editarea din pagina de detaliu.

## Tool AI folosit
- Google Antigravity (Gemini)

## Fișiere create sau modificate

### Docker, configurare și baza de date
- `.gitignore` — creat în rădăcina repository-ului pentru excluderea `.env`, `.env.local`, `node_modules/` și `dist/` (păstrând `.env.example` în Git).
- `backend/.gitignore` — curățat pentru excluderea `node_modules/`, `.env` și `.env.local`.
- `.env.example` și `backend/.env.example` — modele de variabile de mediu cu valori aliniate (`DB_NAME=peakpath`, `DB_USER=peakpath`, `DB_PASSWORD=peakpath_schimba_ma`, `DB_PORT=3306`) pentru utilizator dedicat (nu `root`) și rulare reproductibilă pe o clonă curată.
- `.env` și `backend/.env` — create local cu parole dedicate de dezvoltare (ignorate de Git).
- `docker-compose.yml` — serviciul `db` bazat pe `mariadb:11.4` (`container_name: peakpath-db`), volum persistent `db_data:/var/lib/mysql`, montarea read-only a `database/schema.sql` în `/docker-entrypoint-initdb.d/01-schema.sql` și `healthcheck` MariaDB.
- `database/schema.sql` — începe cu `SET NAMES utf8mb4;`, creează baza `peakpath` (`utf8mb4_unicode_ci`) și tabelele `users`, `masive`, `trasee` cu `PRIMARY KEY`, `FOREIGN KEY` (`ON DELETE CASCADE` către `users`, `ON DELETE SET NULL` către `masive`), `ENUM('ușor', 'mediu', 'dificil')`, `BOOLEAN`, index `idx_trasee_user`, plus datele inițiale (10 masive montane, utilizatorul demo `#1` și 20 de trasee PeakPath, inclusiv un traseu cu `masiv_id = NULL` pentru a demonstra `LEFT JOIN`).
- `tw.json` — actualizat cu `"sample": { "dificultate": "mediu", "masiv_id": 1 }` și `"categories": "masive"`.

### Backend (`backend/`)
- `backend/package.json` și `backend/package-lock.json` — instalate pachetele `mysql2` și `dotenv` (versiune `0.10.0`).
- `backend/src/db.js` — pool de conexiuni `mysql2/promise` (`charset: "utf8mb4"`, `waitForConnections: true`, `connectionLimit: 10`).
- `backend/src/server.js` — încarcă `.env` prin `import "dotenv/config"` și verifică legătura cu baza prin `await pool.query("SELECT 1")` înainte de `app.listen(PORT)`, oprind procesul cu cod `1` dacă baza nu răspunde.
- `backend/src/validation.js` — adăugată validarea câmpului `masiv_id` (număr întreg pozitiv sau `null`) și păstrată validarea prin listă albă pentru `titlu`, `dificultate`, `parcurs` și câmpurile tehnice opționale (`durata`, `echipament`, `descriere`, `diferenta_nivel`, `altitudine_max`, `sezon_optim`).
- `backend/src/routes/masive.js` — ruta `GET /masive` (`SELECT id, nume FROM masive ORDER BY nume`).
- `backend/src/routes/trasee.js` — rescris complet pe MariaDB cu rute `async`, interogare comună `SELECT_TRASEU` cu `LEFT JOIN masive m ON m.id = t.masiv_id`, conversia `parcurs: Boolean(row.parcurs)` în `mapTraseu`, filtrare `user_id = ?` (`DEMO_USER_ID = 1`), ordonare `ORDER BY t.parcurs ASC, t.created_at DESC, t.id DESC` și interogări parametrizate (`?`) peste tot (inclusiv la `PATCH`, unde numele coloanelor provin exclusiv din `Object.keys(date)` validate de `valideazaTraseu`).
- `backend/src/app.js` — montată ruta `/masive` și tratată eroarea de cheie străină `ER_NO_REFERENCED_ROW_2` ca HTTP `400` (`{ "error": "Masivul nu există" }`) în middleware-ul de erori cu 4 parametri.

### Frontend (`frontend/src/`)
- `frontend/src/api.js` — adăugată funcția `fetchMasive()` (cu alias `fetchCategorii`) pentru `GET /masive`.
- `frontend/src/components/TraseuForm.jsx` și `TraseuForm.module.css` — formular refolosibil atât la adăugare, cât și la editare, cu props `masive`, `initial`, `onSubmit`, `submitLabel`, `resetDupaSalvare`, `arataStatus`, `arataDetaliiExtra`, selector de masiv montan (`data-testid="form-masiv_id"`, conversie `"" -> null`, altfel `Number(...)`) și bifă de finalizare (`data-testid="form-parcurs"`) pe o singură linie.
- `frontend/src/components/TraseuCard.jsx` și `TraseuCard.module.css` — afișarea etichetei de masiv montan (`item.masiv_nume`) adusă prin `LEFT JOIN` lângă badge-ul de dificultate.
- `frontend/src/pages/TraseePage.jsx` — încărcare în paralel cu `Promise.all([fetchTrasee(), fetchMasive()])`, inserarea elementelor noi la începutul listei (`[creat, ...prev]`) și transmiterea `masive` + `onSubmit={handleAdd}` către `TraseuForm`.
- `frontend/src/pages/TraseuDetaliuPage.jsx` și `TraseuDetaliuPage.module.css` — rescrisă cu două moduri (afișare / editare prin `TraseuForm`), afișare `masiv_nume ?? "Fără masiv"` și `created_at`, buton `Editează` (`data-testid="detail-edit"`), buton `Șterge` (`data-testid="detail-delete"`) cu confirmare `window.confirm` și redirecționare către `/` prin `useNavigate`, plus buton `Renunță`.
- `frontend/src/pages/DesprePage.jsx`, `frontend/src/components/Layout.jsx`, `frontend/src/index.css` — actualizări minore de text/tehnologii și curățarea unei declarații CSS duplicate.

## Decizii importante
- **Adaptarea domeniului PeakPath**: a doua tabelă este `masive` (cu ruta `/masive` și cheia străină `trasee.masiv_id`), în linie directă cu modelul de date din `README.md` („Categorie: Masivul montan”).
- **Aliniere nume coloane și validare**: câmpurile tehnice suplimentare folosesc `snake_case` (`diferenta_nivel`, `altitudine_max`, `sezon_optim`) atât în `schema.sql`, cât și în `validation.js` și frontend, permițând `PATCH` dinamic sigur pe baza `Object.keys(date)`.
- **Păstrarea diacriticelor și a `LEFT JOIN`**: `SET NAMES utf8mb4;` în `schema.sql`, `charset: "utf8mb4"` în pool-ul `mysql2` și `ENUM('ușor', 'mediu', 'dificil')` păstrează diacriticele românești intacte, iar traseul `#19` (`masiv_id = NULL`) demonstrează comportamentul `LEFT JOIN`.

## Comenzi de testare și rezultate
1. **Docker & Schemă (`S10-R1`, `S10-R7`)**:
   - `docker compose up -d` -> containerul `peakpath-db` (`mariadb:11.4`) pornit și marcat `healthy`.
   - `SHOW TABLES` -> 3 tabele (`masive`, `trasee`, `users`).
   - `information_schema.KEY_COLUMN_USAGE` -> `fk_trasee_user (user_id -> users.id)` și `fk_trasee_masiv (masiv_id -> masive.id)`.
   - Interogare `LEFT JOIN` din clientul `mariadb` -> toate cele 20 de trasee cu diacritice corecte, `parcurs` ca `0`/`1`, iar traseul `#19` păstrat cu `masiv_nume = NULL`.
   - `docker compose down -v` urmat de `docker compose up -d --wait` -> datele de test adăugate au dispărut (`GET /trasee/23 -> 404`), iar cele 20 de trasee inițiale din `schema.sql` au revenit.
2. **Backend API, Securitate & Persistență (`S10-R2`, `S10-R3`, `S10-R5`)**:
   - Cu baza oprită (`docker compose down`): `node src/server.js` afișează mesaj de eroare și iese cu cod `1`.
   - Cu baza pornită: `npm start` afișează `Conectat la MariaDB` și `API pornit pe http://localhost:3001`.
   - Suite de 22 verificări automate pe API:
     - `GET /health` -> `200`, antet CORS `http://localhost:5173` prezent.
     - `GET /masive` -> `200`, 10 masive sortate alfabetic.
     - `GET /trasee` -> `200`, 20 trasee, `parcurs` de tip `boolean`, `masiv_nume` adus prin `LEFT JOIN`, ordonate `parcurs ASC, created_at DESC, id DESC`.
     - `GET /trasee/1 OR 1=1` -> `400` (`Id invalid`).
     - `POST /trasee` cu `masiv_id: 99` -> `400` (`Masivul nu există`, din `ER_NO_REFERENCED_ROW_2`).
     - `POST /trasee` cu titlu `"x'); DROP TABLE trasee; --"` -> `201`, salvat și citit intact, tabela `trasee` neafectată.
     - `POST` + `PATCH` + oprire backend + `docker compose down` + `docker compose up -d` + repornire backend -> elementul `#23` (`Traseu Editat SQL`, masiv `Făgăraș`, `parcurs: true`) a persistat integral (`200`).
3. **Frontend Build, Lint și CRUD end-to-end în browser (`S10-R3`, `S10-R4`)**:
   - `cd frontend && npm run lint && npm run build` -> 0 erori, 0 avertismente.
   - Verificare interactivă în browser pe `http://localhost:5173/`:
     - Încărcare listă cu 20 de trasee și etichetele de masiv montan, validare formular gol (`form-error`), adăugare traseu nou cu masiv `Retezat`, persistență la reload, deschidere pagină de detaliu (`/trasee/21`), editare prin formularul refolosibil (`detail-edit` -> modificare titlu, dificultate, masiv `Bucegi` și bifă `form-parcurs`), persistență la reload, ștergere din pagina de detaliu (`detail-delete` + confirmare `window.confirm`) cu redirecționare automată la `/`, plus verificare `/despre` și `/inexistent-404`.
     - 0 erori în consola browserului.
4. **Verificare `.gitignore` (`S10-R6`)**:
   - `git status` și `git check-ignore -v .env backend/.env .env.example backend/.env.example` confirmă că `.env` și `backend/.env` sunt ignorate, în timp ce `.env.example` și `backend/.env.example` sunt incluse în repository.

## Limitări cunoscute
- Toate traseele aparțin temporar utilizatorului demo fix (`DEMO_USER_ID = 1`); autentificarea cu JWT și separarea datelor pe utilizatori urmează în Etapa 11.
- Cerința `S10-R9` (commit-ul `Stage 10: MariaDB and full CRUD` și `git push`) este lăsată utilizatorului, conform solicitării.
