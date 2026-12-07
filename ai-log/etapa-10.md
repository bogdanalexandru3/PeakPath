# Jurnal AI - Etapa 10

## Scop
Migrarea aplicației de la stocarea în memorie la MariaDB în Docker Compose și adăugarea operațiilor CRUD pentru trasee, inclusiv editarea și ștergerea din interfață.

## Instrument AI folosit
- Google Antigravity (Gemini)

## Rezumatul modificărilor
- Configurare MariaDB 11.4, schemă cu tabelele `users`, `masive` și `trasee`, relații și date inițiale.
- Backend conectat la baza de date prin `mysql2/promise`; rute pentru masive și trasee, validare și interogări parametrizate.
- Frontend actualizat pentru afișarea masivelor și operațiile de adăugare, editare și ștergere a traseelor.
- Configurare `.env` și `.gitignore` pentru valorile locale.

## Verificări
- Containerul MariaDB a pornit și a trecut verificarea de sănătate; schema și datele inițiale au fost verificate.
- Au fost rulate verificări API pentru citire, creare, editare, ștergere, validare și persistența datelor.
- `npm run lint` și `npm run build` în frontend s-au încheiat fără erori.
- Fluxul CRUD a fost verificat în browser.

## Decizii și limitări
- Traseele sunt asociate temporar utilizatorului demo (`DEMO_USER_ID = 1`); autentificarea și separarea datelor sunt tratate în Etapa 11.
- Commit-ul și publicarea modificărilor (`S10-R9`) rămân de făcut de utilizator.
