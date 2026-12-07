# PeakPath

##- Etapa 1

PeakPath este o aplicație web care funcționează ca un jurnal de drumeții, permițând utilizatorilor să își țină evidența traseelor montane.

## Modul de rulare
Aplicația este împărțită în baza de date MariaDB (`docker-compose.yml`), `backend/` (API Express pe portul `3001`) și `frontend/` (React cu Vite pe portul `5173`):

Pasul 1 (Baza de date MariaDB în Docker):
```sh
cp .env.example .env
docker compose up -d
```

Terminal 1 (Backend):
```sh
cd backend
cp .env.example .env
npm install
npm run dev
```

Terminal 2 (Frontend):
```sh
cd frontend
npm install
npm run dev
```

Deschideți adresa afișată în terminal, de obicei `http://localhost:5173`. Pentru resetarea bazei de date la datele inițiale din `database/schema.sql`, rulați `docker compose down -v && docker compose up -d`.

## Modelul de Date
* **Nume:** Numele traseului (Text)
* **Stare:** Parcurs sau Planificat (Da/Nu)
* **Etichetă:** Dificultate - Ușor, Mediu, Dificil (Listă fixă)
* **Categorie:** Masivul montan (Grupare)

## Elemente de test (Carduri precompletate)
1. Creasta Pietrei Craiului - Piatra Craiului (Dificil) - Parcurs
2. Cabana Mălăiești - Bucegi (Ușor) - Planificat
3. Vârful Moldoveanu - Făgăraș (Mediu) - Planificat

## Stadiul Proiectului (Status)
- [x] Stage 1: Static mockup HTML & CSS
- [x] Stage 2: Data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: React components rendered from data
- [x] Stage 5: Local state and events
- [x] Stage 6: Loading data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [ ] Stage 12: Docker Compose

## Tabel de verificare - Etapa 1

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S1-R1 | README: description, fields, sample data, how to run | [README.md](https://github.com/bogdanalexandru3/PeakPath/blob/f465531/README.md#L1-L19) | Read the README and confirm the description, data model, sample entries, and run instructions are present. |
| S1-R2 | AI usage section | [README.md](https://github.com/bogdanalexandru3/PeakPath/blob/f465531/README.md#L39-L40) | Read the AI usage section in the README. |
| S1-R3 | AI log for stage 1 | [ai-log/etapa-01.md](https://github.com/bogdanalexandru3/PeakPath/blob/f465531/ai-log/etapa-01.md#L1-L14) | Open the AI log file and confirm it contains the Stage 1 AI usage notes. |
| S1-R4 | Header, form (text + select), 3 cards with own data | [index.html](https://github.com/bogdanalexandru3/PeakPath/blob/f465531/index.html#L9-L94) | Open the page and verify the title, form fields, and three travel cards are visible. |
| S1-R5 | Finished card looks different | [style.css](https://github.com/bogdanalexandru3/PeakPath/blob/f465531/style.css#L40-L70), [style.css](https://github.com/bogdanalexandru3/PeakPath/blob/f465531/style.css#L155-L170) | Inspect the completed card styles and confirm it is visually marked as completed. |
| S1-R6 | 2 columns on desktop, 1 under 700px | [style.css](https://github.com/bogdanalexandru3/PeakPath/blob/f465531/style.css#L96-L104), [style.css](https://github.com/bogdanalexandru3/PeakPath/blob/f465531/style.css#L197-L202) | Resize below 700px and confirm the layout switches to one column. |
| S1-R7 | Visible focus, readable dark theme | [style.css](https://github.com/bogdanalexandru3/PeakPath/blob/f465531/style.css#L15-L25), [style.css](https://github.com/bogdanalexandru3/PeakPath/blob/f465531/style.css#L127-L147) | Navigate with Tab and check the focus ring, then inspect the dark mode colors. |
| S1-R8 | Commit “Stage 1” pushed link to the commit | [GitHub commit history](https://github.com/bogdanalexandru3/PeakPath/commits/main) | Confirm the latest pushed commit message is Stage 1 and matches the project history. |

## Stage 2: data logic
Plain JavaScript, no DOM. `mockup/trasee.js` holds the trail array and the functions that read and change it. Results are printed in the browser console (F12).

## Tabel de verificare - Etapa 2

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S2-R1 | JS file linked, logs on page load | [mockup/index.html script](https://github.com/bogdanalexandru3/PeakPath/blob/main/mockup/index.html#L93), [console output](https://github.com/bogdanalexandru3/PeakPath/blob/main/mockup/trasee.js#L74-L100) | Open the mockup page, press F12, and confirm console output appears on load. |
| S2-R2 | 3+ items with id, name, state, tag | [mockup/trasee.js data set](https://github.com/bogdanalexandru3/PeakPath/blob/main/mockup/trasee.js#L4-L8) | Read the array structure and confirm three trails have the required fields. |
| S2-R3 | list, count, search, add, toggle, delete | [mockup/trasee.js functions](https://github.com/bogdanalexandru3/PeakPath/blob/main/mockup/trasee.js#L13-L72) | Read the functions and check the console output from the demo flow. |
| S2-R4 | add rejects empty name and invalid tag | [mockup/trasee.js validation](https://github.com/bogdanalexandru3/PeakPath/blob/main/mockup/trasee.js#L35-L48), [validation calls](https://github.com/bogdanalexandru3/PeakPath/blob/main/mockup/trasee.js#L95-L96) | Verify the last two console lines show rejected input for empty title and invalid difficulty. |
| S2-R5 | original array unchanged after add | [mockup/trasee.js immutability check](https://github.com/bogdanalexandru3/PeakPath/blob/main/mockup/trasee.js#L85) | Inspect the console output showing original length remains unchanged. |
| S2-R6 | README Stage 2 section + AI log | [README.md Stage 2 section](https://github.com/bogdanalexandru3/PeakPath/blob/main/README.md#stage-2-data-logic), [ai-log/etapa-02.md](https://github.com/bogdanalexandru3/PeakPath/blob/main/ai-log/etapa-02.md) | Read the Stage 2 section and AI log. |
| S2-R7 | commit “Stage 2” pushed link to the commit | [GitHub commit history](https://github.com/bogdanalexandru3/PeakPath/commits/main) | Confirm the latest pushed commit message is Stage 2 and matches the repository history. |

## Etapa 3: Vite and React project
The app now lives in `frontend/`, built with Vite. The data from stage 2 moved into the main component; the list is still printed raw.

## How to run
```sh
cd frontend
npm install
npm run dev
```
Then open the address printed in the terminal (usually `http://localhost:5173`).

## AI usage
## Tabel de verificare - Etapa 3

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S3-R1 | npm run dev starts without errors | [frontend/package.json](https://github.com/bogdanalexandru3/PeakPath/blob/8bf76f8e4c5636de51e3e6c1370e6f9aff00a4cc/frontend/package.json) | npm install, npm run dev |
| S3-R2 | app name and counter computed from data | [frontend/src/App.jsx](https://github.com/bogdanalexandru3/PeakPath/blob/8bf76f8e4c5636de51e3e6c1370e6f9aff00a4cc/frontend/src/App.jsx#L25-L35) | edit data, save |
| S3-R3 | data from README, not from the example | [frontend/src/App.jsx](https://github.com/bogdanalexandru3/PeakPath/blob/8bf76f8e4c5636de51e3e6c1370e6f9aff00a4cc/frontend/src/App.jsx#L1-L23) | compare with README |
| S3-R4 | stage 1 styles reused | [frontend/src/App.css](https://github.com/bogdanalexandru3/PeakPath/blob/8bf76f8e4c5636de51e3e6c1370e6f9aff00a4cc/frontend/src/App.css) | look at the page |
| S3-R5 | node_modules ignored, build passes | [frontend/.gitignore](https://github.com/bogdanalexandru3/PeakPath/blob/8bf76f8e4c5636de51e3e6c1370e6f9aff00a4cc/frontend/.gitignore) | npm run build |
| S3-R6 | README Stage 3 section + AI log | [README.md](https://github.com/bogdanalexandru3/PeakPath/blob/8bf76f8e4c5636de51e3e6c1370e6f9aff00a4cc/README.md), [ai-log/etapa-03.md](https://github.com/bogdanalexandru3/PeakPath/blob/8bf76f8e4c5636de51e3e6c1370e6f9aff00a4cc/ai-log/etapa-03.md) | read |
| S3-R7 | commit “Stage 3” pushed | [Stage 3 commit](https://github.com/bogdanalexandru3/PeakPath/commit/8bf76f8e4c5636de51e3e6c1370e6f9aff00a4cc) | confirm the Stage 3 commit is published |

## Lista de verificare - Etapa 3
- [x] S3-R1 `npm run dev` pornește fără erori.
- [x] S3-R2 Pagina afișează numele aplicației și contorul calculat din date.
- [x] S3-R3 Datele sunt cele din README, nu cele din exemplu.
- [x] S3-R4 Stilurile din Etapa 1 se regăsesc în aplicație.
- [x] S3-R5 `node_modules/` nu apare pe GitHub, iar `npm run build` rulează fără erori.
- [x] S3-R6 README-ul este actualizat, iar jurnalul AI este completat.
- [x] S3-R7 Commit-ul Stage 3 este publicat pe GitHub.

## AI usage
Acest proiect a utilizat asistență AI (Gemini). Log-urile conversațiilor se regăsesc în fișierul `ai-log/etapa-02.md`.
Pentru Etapa 3, jurnalul este în `ai-log/etapa-03.md`.

## Etapa 4: Componente construite din date
Lista traseelor este randată din array prin două componente React:
- `TraseeList` primește toate traseele prin props și generează lista.
- `TraseuCard` primește un singur traseu prin props și afișează datele și starea acestuia.

Jurnalul AI pentru Etapa 4 este în `ai-log/etapa-04.md`.

## Tabel de verificare - Etapa 4

| ID | Cerință | Unde | Cum se verifică |
| --- | --- | --- | --- |
| S4-R1 | Cel puțin două componente, fiecare în fișier propriu | `frontend/src/components/` | Deschideți folderul și verificați cele două fișiere JSX. |
| S4-R2 | Cardul primește datele prin props | `frontend/src/components/TraseuCard.jsx` | Verificați prop-ul `traseu`; componenta nu accesează array-ul. |
| S4-R3 | Lista folosește `map` și `key={traseu.id}` | `frontend/src/components/TraseeList.jsx` | Deschideți aplicația și verificați consola browserului. |
| S4-R4 | Lista goală afișează un mesaj | `frontend/src/components/TraseeList.jsx` | Înlocuiți temporar array-ul cu `[]`. |
| S4-R5 | Starea traseului schimbă aspectul cardului | `frontend/src/components/TraseuCard.jsx` | Modificați temporar `parcurs` pentru un traseu. |
| S4-R6 | README și jurnal AI actualizate | `README.md`, `ai-log/etapa-04.md` | Citiți secțiunea și jurnalul Etapei 4. |
| S4-R7 | Commit-ul Stage 4 este publicat pe GitHub | Istoricul GitHub | Verificați commit-ul „Stage 4: components rendered from data”. |

## Stage 5: local state and events
The list lives in React state. Checking and deleting work from the page, and the counters in the header follow automatically. A button in the header switches between light and dark mode. Changes are lost on refresh, which is what stage 6 and stage 10 fix.

Jurnalul AI pentru Etapa 5 este în `ai-log/etapa-05.md`.

## Tabel de verificare - Etapa 5

| ID | Cerință | Unde | Cum se verifică |
| --- | --- | --- | --- |
| S5-R1 | List kept in `useState`, in `App` | [App.jsx](https://github.com/bogdanalexandru3/PeakPath/blob/main/frontend/src/App.jsx#L35-L36) | Read the list state initialization. |
| S5-R2 | Toggling changes state and card appearance | [App.jsx](https://github.com/bogdanalexandru3/PeakPath/blob/main/frontend/src/App.jsx#L39-L47), [TraseuCard.jsx](https://github.com/bogdanalexandru3/PeakPath/blob/main/frontend/src/components/TraseuCard.jsx#L14-L19) | Click a checkbox and check the card. |
| S5-R3 | Delete removes the item | [App.jsx](https://github.com/bogdanalexandru3/PeakPath/blob/main/frontend/src/App.jsx#L49-L51), [TraseuCard.jsx](https://github.com/bogdanalexandru3/PeakPath/blob/main/frontend/src/components/TraseuCard.jsx#L27-L31) | Click Delete. |
| S5-R4 | Header counter is derived, not stored in state | [App.jsx](https://github.com/bogdanalexandru3/PeakPath/blob/main/frontend/src/App.jsx#L37) | Toggle or delete an item and watch the header. |
| S5-R5 | State updates are immutable | [App.jsx](https://github.com/bogdanalexandru3/PeakPath/blob/main/frontend/src/App.jsx#L39-L51) | Read the update functions. |
| S5-R6 | Light/dark toggle sets state and `data-theme` on `<html>` | [App.jsx](https://github.com/bogdanalexandru3/PeakPath/blob/main/frontend/src/App.jsx#L28-L33), [App.jsx](https://github.com/bogdanalexandru3/PeakPath/blob/main/frontend/src/App.jsx#L53-L68), [App.css](https://github.com/bogdanalexandru3/PeakPath/blob/main/frontend/src/App.css#L15-L41) | Click the theme button with both system themes. |
| S5-R7 | No console warnings; README and AI log updated | [README.md Stage 5](https://github.com/bogdanalexandru3/PeakPath/blob/main/README.md#stage-5-local-state-and-events), [ai-log/etapa-05.md](https://github.com/bogdanalexandru3/PeakPath/blob/main/ai-log/etapa-05.md) | Open DevTools Console and read the documentation. |
| S5-R8 | Stage 5 commit pushed | [GitHub commit history](https://github.com/bogdanalexandru3/PeakPath/commits/main) | Confirm the Stage 5 commit is published. |

## Stage 6: data from a mock API
The list is served by json-server from `db.json`. The app fetches it on load
and shows a loading state and an error state.

```sh
npm run api # terminal 1, http://localhost:3001
npm run dev # terminal 2, http://localhost:5173
```

Jurnalul AI pentru Etapa 6 este în `ai-log/etapa-06.md`.

## Tabel de verificare - Etapa 6

| ID | Cerință | Unde (permalink) | Cum se verifică |
| --- | --- | --- | --- |
| S6-R1 | npm run api pornește, iar ruta resursei afișează JSON în browser | [package.json#L11](https://github.com/bogdanalexandru3/PeakPath/blob/3ccd78cfed827d472cb224d607d6848c65fc43c7/frontend/package.json#L11), [db.json](https://github.com/bogdanalexandru3/PeakPath/blob/3ccd78cfed827d472cb224d607d6848c65fc43c7/frontend/db.json) | Deschide localhost:3001/trasee |
| S6-R2 | Datele nu mai sunt scrise în codul React | [App.jsx#L12](https://github.com/bogdanalexandru3/PeakPath/blob/3ccd78cfed827d472cb224d607d6848c65fc43c7/frontend/src/App.jsx#L12) | Citire cod (`useState([])`) |
| S6-R3 | La încărcare apare mesajul de așteptare | [App.jsx#L81](https://github.com/bogdanalexandru3/PeakPath/blob/3ccd78cfed827d472cb224d607d6848c65fc43c7/frontend/src/App.jsx#L81) | Rulare cu `--delay 4000` |
| S6-R4 | Cu API-ul oprit apare mesajul de eroare, nu o pagină goală | [App.jsx#L82-L86](https://github.com/bogdanalexandru3/PeakPath/blob/3ccd78cfed827d472cb224d607d6848c65fc43c7/frontend/src/App.jsx#L82-L86) | Oprire `npm run api`, refresh |
| S6-R5 | fetch apare doar în api.js, iar adresa API-ului se citește din variabila de mediu | [api.js#L2-L10](https://github.com/bogdanalexandru3/PeakPath/blob/3ccd78cfed827d472cb224d607d6848c65fc43c7/frontend/src/api.js#L2-L10), [.env.example](https://github.com/bogdanalexandru3/PeakPath/blob/3ccd78cfed827d472cb224d607d6848c65fc43c7/frontend/.env.example) | Căutare `fetch` în proiect |
| S6-R6 | README-ul conține secțiunea etapei, iar ai-log/etapa-06.md este completat | [README.md](https://github.com/bogdanalexandru3/PeakPath/blob/3ccd78cfed827d472cb224d607d6848c65fc43c7/README.md#stage-6-data-from-a-mock-api), [ai-log/etapa-06.md](https://github.com/bogdanalexandru3/PeakPath/blob/3ccd78cfed827d472cb224d607d6848c65fc43c7/ai-log/etapa-06.md) | Citire fișiere |
| S6-R7 | Commit-ul Stage 6: ... este publicat pe GitHub | [Commit Stage 6](https://github.com/bogdanalexandru3/PeakPath/commit/3ccd78cfed827d472cb224d607d6848c65fc43c7) | Istoric commit-uri pe GitHub |

## Lista de verificare - Etapa 6
- [x] S6-R1 npm run api pornește, iar ruta resursei afișează JSON în browser.
- [x] S6-R2 Datele nu mai sunt scrise în codul React.
- [x] S6-R3 La încărcare apare mesajul de așteptare.
- [x] S6-R4 Cu API-ul oprit apare mesajul de eroare, nu o pagină goală.
- [x] S6-R5 fetch apare doar în api.js, iar adresa API-ului se citește din variabila de mediu.
- [x] S6-R6 README-ul conține secțiunea etapei, iar ai-log/etapa-06.md este completat.
- [x] S6-R7 Commit-ul Stage 6 este publicat pe GitHub.

## Stage 7: form and validation
Tasks can be added from the page. The form is controlled and validated,
and every change (add, toggle, delete) goes to the API before it shows up
in the list.

Jurnalul AI pentru Etapa 7 este în `ai-log/etapa-07.md`.

## Tabel de verificare - Etapa 7

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S7-R1 | controlled form: value + onChange on every field | [TraseuForm.jsx](frontend/src/components/TraseuForm.jsx#L55-L105) | read |
| S7-R2 | empty title shows an error, nothing is sent | [TraseuForm.jsx](frontend/src/components/TraseuForm.jsx#L19-L24) | submit empty, watch Network |
| S7-R3 | added item shows in the list and survives refresh | [App.jsx](frontend/src/App.jsx#L41-L44), [api.js](frontend/src/api.js#L21-L23) | add, refresh |
| S7-R4 | toggle and delete survive refresh | [App.jsx](frontend/src/App.jsx#L46-L65) | toggle/delete, refresh |
| S7-R5 | button disabled while sending, form cleared only on success | [TraseuForm.jsx](frontend/src/components/TraseuForm.jsx#L26-L52) | –delay 3000; stop API and submit |
| S7-R6 | tw.json and the data-testid attributes from table 7.3 | [tw.json](tw.json), [TraseuCard.jsx](frontend/src/components/TraseuCard.jsx) | querySelectorAll in the console |
| S7-R7 | README Stage 7 section + AI log | [README.md](README.md#stage-7-form-and-validation), [ai-log/etapa-07.md](ai-log/etapa-07.md) | read |
| S7-R8 | commit “Stage 7” pushed | [Commit Stage 7](https://github.com/bogdanalexandru3/PeakPath/commit/55537052699a5979392ecce175303511af9f3c89) | commit history |

## Lista de verificare - Etapa 7
- [x] S7-R1 Formularul este controlat: fiecare câmp are value și onChange.
- [x] S7-R2 Câmpul gol produce un mesaj de eroare și nu se trimite nicio cerere.
- [x] S7-R3 Elementul adăugat apare în listă și rămâne după reîncărcarea paginii.
- [x] S7-R4 Bifarea și ștergerea rămân după reîncărcarea paginii.
- [x] S7-R5 Butonul este dezactivat în timpul trimiterii, iar formularul se golește doar dacă salvarea a reușit.
- [x] S7-R6 Fișierul tw.json există în rădăcina repository-ului, iar elementele din tabelul 7.3 au atributele data-testid.
- [x] S7-R7 README-ul conține secțiunea etapei, iar ai-log/etapa-07.md este completat.
- [x] S7-R8 Commit-ul Stage 7 este publicat pe GitHub.

## Stage 8: routing and detail page
Three pages behind React Router: the list, a detail page at `/trasee/:id`,
and an about page, plus a 404 page. Component styles moved to CSS Modules.

## Status
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [ ] Stage 12: Docker Compose

Jurnalul AI pentru Etapa 8 este în `ai-log/etapa-08.md`.

## Tabel de verificare - Etapa 8

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S8-R1 | header navigation changes page without reload | [App.jsx](frontend/src/App.jsx), [Layout.jsx](frontend/src/components/Layout.jsx) | click links, watch Network |
| S8-R2 | click on an item opens its detail page | [TraseuCard.jsx](frontend/src/components/TraseuCard.jsx), [TraseuDetaliuPage.jsx](frontend/src/pages/TraseuDetaliuPage.jsx) | click a title |
| S8-R3 | refresh on the detail URL works; missing id shows an error | [TraseuDetaliuPage.jsx](frontend/src/pages/TraseuDetaliuPage.jsx) | refresh /trasee/1, open /trasee/999 |
| S8-R4 | unknown URL shows the app 404 page | [App.jsx](frontend/src/App.jsx), [NotFoundPage.jsx](frontend/src/pages/NotFoundPage.jsx) | open /ceva |
| S8-R5 | each component has its .module.css; index.css only shared styles | `src/components`, `src/pages`, [index.css](frontend/src/index.css) | read |
| S8-R6 | data-testid attributes from tables 7.3 and 8.2; detail route /<resource>/:id | [Layout.jsx](frontend/src/components/Layout.jsx), [TraseuCard.jsx](frontend/src/components/TraseuCard.jsx), [TraseuDetaliuPage.jsx](frontend/src/pages/TraseuDetaliuPage.jsx), [NotFoundPage.jsx](frontend/src/pages/NotFoundPage.jsx) | querySelector in the console |
| S8-R7 | README Stage 8 section + AI log | [README.md](#stage-8-routing-and-detail-page), [ai-log/etapa-08.md](ai-log/etapa-08.md) | read |
| S8-R8 | commit “Stage 8” pushed | link to the commit | commit history |

## Lista de verificare - Etapa 8
- [x] S8-R1 Navigarea din antet schimbă pagina fără reîncărcare.
- [x] S8-R2 Un click pe un element deschide pagina lui de detaliu, cu datele corecte.
- [x] S8-R3 Reîncărcarea pe adresa de detaliu funcționează, iar un id inexistent produce un mesaj de eroare.
- [x] S8-R4 O adresă inexistentă duce la pagina 404 a aplicației.
- [x] S8-R5 Fiecare componentă are propriul fișier .module.css, iar index.css conține doar stiluri comune.
- [x] S8-R6 Atributele data-testid din tabelele 7.3 și 8.2 sunt prezente, iar ruta de detaliu este /trasee/:id.
- [x] S8-R7 README-ul conține secțiunea etapei, iar ai-log/etapa-08.md este completat.
- [x] S8-R8 Commit-ul Stage 8 este publicat pe GitHub.

## Stage 9: own backend with Express

`json-server` a fost înlocuit de un API propriu scris în Node.js cu Express 5 în folderul `backend/`.
- `json-server` și `frontend/db.json` au fost eliminate din proiect;
- API-ul propriu se află în `backend/` (`src/server.js`, `src/app.js`, `src/validation.js`, `src/routes/trasee.js`);
- toate cele cinci rute REST sunt implementate pentru `/trasee` (`GET /trasee`, `GET /trasee/:id`, `POST /trasee`, `PATCH /trasee/:id`, `DELETE /trasee/:id`), alături de `GET /health`;
- datele sunt validate pe server prin listă albă de câmpuri și restricții de tip/lungime în `backend/src/validation.js`;
- datele sunt păstrate în memorie și se resetează la repornirea serverului (în Etapa 10 se mută în MariaDB);
- CORS este configurat pe server pentru `http://localhost:5173` (sau `process.env.CORS_ORIGIN`);
- frontendul continuă să folosească exclusiv `frontend/src/api.js`, citind mesajele `body.error` returnate de server;
- UI-ul a fost rafinat într-un stil modern, aerisit și montan.

### How to run

Terminal 1 (Backend, port 3001):
```sh
cd backend
npm install
npm run dev
```

Terminal 2 (Frontend, port 5173):
```sh
cd frontend
npm install
npm run dev
```

Jurnalul AI pentru Etapa 9 este în `ai-log/etapa-09.md`.

## Tabel de verificare - Etapa 9

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S9-R1 | npm run dev in backend/ starts the API on 3001 | backend/package.json, backend/src/server.js | run it and open /health |
| S9-R2 | all five routes answer with the right codes | backend/src/routes/trasee.js | test with curl |
| S9-R3 | invalid data returns 400 with a clear message | backend/src/validation.js | POST empty or invalid data |
| S9-R4 | React app works with json-server removed | frontend/package.json, frontend/src/api.js | stop json-server and use Express |
| S9-R5 | no CORS errors in the browser console | backend/src/app.js | open frontend and inspect console |
| S9-R6 | README Stage 9 section and AI log are complete | README.md, ai-log/etapa-09.md | read |
| S9-R7 | commit “Stage 9” pushed | GitHub commit history | verify commit history |

## Lista de verificare - Etapa 9

- [x] S9-R1 `npm run dev` din `backend/` pornește serverul pe portul 3001.
- [x] S9-R2 Cele cinci rute răspund corect din `curl`, cu codurile HTTP corespunzătoare (200, 201, 204, 400, 404).
- [x] S9-R3 O cerere cu date invalide întoarce 400 și un mesaj clar în formatul `{ "error": "..." }`.
- [x] S9-R4 Aplicația React funcționează cu `json-server` oprit și eliminat din proiect.
- [x] S9-R5 Consola browserului nu are erori CORS (`Access-Control-Allow-Origin: http://localhost:5173`).
- [x] S9-R6 README-ul conține secțiunea etapei, iar `ai-log/etapa-09.md` este completat.
- [x] S9-R7 Commit-ul `Stage 9: own backend with Express` este publicat pe GitHub.

## Stage 10: MariaDB and full CRUD

MariaDB runs in Docker. Data lives in three tables (`users`, `masive`, `trasee`), with primary and foreign keys (`ON DELETE CASCADE` for `user_id`, `ON DELETE SET NULL` for `masiv_id`), `ENUM('ușor', 'mediu', 'dificil')`, `BOOLEAN`, parameterized queries, and a `LEFT JOIN` that brings the mountain massif name (`masiv_nume`) with every trail. Editing and deleting are also available on the detail page via the reusable `TraseuForm` component.

```sh
cp .env.example .env
docker compose up -d
```

For the backend (`backend/.env` must match the database credentials from `.env`):
```sh
cd backend
cp .env.example .env
npm install
npm run dev
```

To reset the database back to the initial seed data in `database/schema.sql`:
```sh
docker compose down -v
docker compose up -d
```

### Status
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [ ] Stage 12: Docker Compose

Jurnalul AI pentru Etapa 10 este în `ai-log/etapa-10.md`.

## Tabel de verificare - Etapa 10

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S10-R1 | three tables with primary and foreign keys | [database/schema.sql#L17-L49](database/schema.sql#L17-L49) | read / `SHOW TABLES`, `information_schema` |
| S10-R2 | data survives server and container restart | [docker-compose.yml#L17-L30](docker-compose.yml#L17-L30) (volume `db_data`) | restart Node & Docker, refresh |
| S10-R3 | list shows the category name via JOIN | [backend/src/routes/trasee.js#L10-L18](backend/src/routes/trasee.js#L10-L18) (`SELECT_TRASEU`), [backend/src/routes/masive.js](backend/src/routes/masive.js) | open the list / `GET /masive` |
| S10-R4 | add, edit, toggle, delete from the UI | [frontend/src/pages/TraseuDetaliuPage.jsx#L47-L64](frontend/src/pages/TraseuDetaliuPage.jsx#L47-L64), [TraseuDetaliuPage.jsx#L190-L356](frontend/src/pages/TraseuDetaliuPage.jsx#L190-L356), [TraseuForm.jsx](frontend/src/components/TraseuForm.jsx) | try each action from the UI |
| S10-R5 | no SQL built from client values | [backend/src/routes/trasee.js#L25-L126](backend/src/routes/trasee.js#L25-L126) (all queries use `?`) | search for `${` in queries / test SQLi |
| S10-R6 | `.env` not on GitHub, app user is not root | [.gitignore](.gitignore), [backend/.gitignore](backend/.gitignore), [.env.example](.env.example), [backend/.env.example](backend/.env.example) | repo file list / `git status` |
| S10-R7 | `compose up` starts the DB, `down -v` resets it | [docker-compose.yml](docker-compose.yml), [database/schema.sql](database/schema.sql) | run both commands |
| S10-R8 | README Stage 10 section + AI log | [README.md](#stage-10-mariadb-and-full-crud), [ai-log/etapa-10.md](ai-log/etapa-10.md) | read |
| S10-R9 | commit “Stage 10” pushed | [GitHub commit history](https://github.com/bogdanalexandru3/PeakPath/commits/main) | commit history |

## Lista de verificare - Etapa 10

- [x] S10-R1 Există trei tabele (`users`, `masive`, `trasee`), cu chei primare și chei străine.
- [x] S10-R2 Datele rămân după repornirea serverului și a containerului.
- [x] S10-R3 Lista afișează numele categoriei (`masiv_nume`), adus prin `LEFT JOIN`.
- [x] S10-R4 Adăugarea, modificarea, bifarea și ștergerea funcționează din interfață.
- [x] S10-R5 Nicio interogare nu construiește SQL din valori primite de la client.
- [x] S10-R6 `.env` nu este pe GitHub, iar aplicația nu se conectează cu `root`.
- [x] S10-R7 `docker compose up -d` pornește baza de date, iar `docker compose down -v` o resetează la datele de test.
- [x] S10-R8 README-ul conține secțiunea etapei, iar `ai-log/etapa-10.md` este completat.
- [x] S10-R9 Commit-ul `Stage 10: MariaDB and full CRUD` este publicat pe GitHub.

## Stage 11: authentication

Register and login with hashed passwords (`bcryptjs`, cost 10) and JWT (`jsonwebtoken`). Every trail (`/trasee`) belongs to a user, and `user_id` always comes exclusively from the verified token (`req.user.id`), never from the request body or query string. Routes under `/trasee` are protected by the `requireAuth` middleware, while `/auth/*`, `/masive`, and `/health` remain accessible for authentication, shared mountain massifs, and health checks. The server refuses to start if `JWT_SECRET` is missing or shorter than 32 characters.

Demo accounts (after resetting the database with `docker compose down -v && docker compose up -d`):
- `ana@peakpath.local` / `parola123` (10 trasee montane)
- `bogdan@peakpath.local` / `parola123` (10 trasee montane separate)

Generate a random `JWT_SECRET` for `backend/.env`:
```sh
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

### Status
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [ ] Stage 12: Docker Compose

Jurnalul AI pentru Etapa 11 este în `ai-log/etapa-11.md`.

## Tabel de verificare - Etapa 11

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S11-R1 | register creates an account; password stored only as a bcrypt hash | [backend/src/routes/auth.js#L28-L63](backend/src/routes/auth.js#L28-L63) | `SELECT id, email, parola_hash FROM users` |
| S11-R2 | wrong login returns 401 with a message that does not say what was wrong | [backend/src/routes/auth.js#L65-L83](backend/src/routes/auth.js#L65-L83) | wrong password, unknown email |
| S11-R3 | protected route returns 401 without token | [backend/src/app.js#L23-L24](backend/src/app.js#L23-L24), [backend/src/middleware/auth.js#L4-L20](backend/src/middleware/auth.js#L4-L20) | `curl` without `Authorization` header or with invalid token |
| S11-R4 | two users see different lists | [backend/src/routes/trasee.js#L48-L55](backend/src/routes/trasee.js#L48-L55) (`req.user.id`), [database/schema.sql#L64-L70](database/schema.sql#L64-L70) | log in as Ana, then Bogdan |
| S11-R5 | another user's item gives 404 on read, update and delete | [backend/src/routes/trasee.js#L25-L46](backend/src/routes/trasee.js#L25-L46) (`loadTraseu`), [backend/src/routes/trasee.js#L93-L126](backend/src/routes/trasee.js#L93-L126) | `curl` with Ana's token on Bogdan's trail id |
| S11-R6 | `user_id` comes only from `req.user.id` | [backend/src/routes/trasee.js#L7-L126](backend/src/routes/trasee.js#L7-L126) | search for `DEMO_USER_ID`, `req.body.user_id` |
| S11-R7 | refresh keeps the session, logout closes it | [frontend/src/auth/AuthContext.jsx#L11-L37](frontend/src/auth/AuthContext.jsx#L11-L37), [frontend/src/auth/ProtectedRoute.jsx](frontend/src/auth/ProtectedRoute.jsx), [frontend/src/components/Layout.jsx#L30-L33](frontend/src/components/Layout.jsx#L30-L33) | refresh, then `Ieșire` |
| S11-R8 | README Stage 11 section + AI log | [README.md#stage-11-authentication](README.md#stage-11-authentication), [ai-log/etapa-11.md](ai-log/etapa-11.md) | read |
| S11-R9 | commit “Stage 11” pushed | [GitHub commit history](https://github.com/bogdanalexandru3/PeakPath/commits/main) | commit history |

## Lista de verificare - Etapa 11

- [x] S11-R1 Înregistrarea creează cont, iar în baza de date parola apare doar ca hash, care începe cu `$2b$` (verificat cu `docker compose exec db mariadb ...`).
- [x] S11-R2 Autentificarea cu date greșite răspunde `401`, cu un mesaj care nu spune ce anume a fost greșit.
- [x] S11-R3 Fără token, ruta protejată (`/trasee`) răspunde `401` (verificat cu `curl`/Node).
- [x] S11-R4 Doi utilizatori văd liste diferite.
- [x] S11-R5 Un utilizator primește `404` pentru elementul altuia, la citire, la modificare și la ștergere.
- [x] S11-R6 În cod, `user_id` vine doar din `req.user.id`.
- [x] S11-R7 Reîncărcarea paginii păstrează sesiunea, iar butonul `Ieșire` o închide.
- [x] S11-R8 README-ul conține secțiunea etapei, iar `ai-log/etapa-11.md` este completat.
- [ ] S11-R9 Commit-ul `Stage 11: authentication with JWT` este publicat pe GitHub.


