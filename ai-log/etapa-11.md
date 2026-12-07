# Jurnal AI - Etapa 11

## Scop
Adăugarea autentificării și înregistrării utilizatorilor, protejarea rutelor pentru trasee și separarea datelor fiecărui cont.

## Instrument AI folosit
- Google Antigravity (Gemini)

## Rezumatul modificărilor
- Backend: parole stocate cu bcrypt, autentificare JWT, middleware pentru verificarea sesiunii și rute de înregistrare, autentificare și profil.
- Rutele pentru trasee folosesc utilizatorul identificat prin token; accesul la traseele altor conturi este refuzat.
- Frontend: formulare de autentificare și înregistrare, verificarea sesiunii, protejarea paginilor private și opțiune de ieșire din cont.
- Datele demo au fost actualizate pentru a include doi utilizatori cu liste separate de trasee.

## Verificări
- Au fost rulate verificări API pentru token-uri valide, invalide și expirate, înregistrare, autentificare și accesul la trasee.
- Verificările au inclus și stocarea hash-urilor pentru parole și refuzul accesului la resursele altui utilizator.
- `npm run lint` și `npm run build` în frontend s-au încheiat fără erori.
- Fluxurile de autentificare, înregistrare și navigare au fost verificate în browser.

## Decizii și limitări
- Token-ul este păstrat în `localStorage` pentru simplitatea proiectului; aplicațiile de producție preferă de regulă cookie-uri `httpOnly`.
- Commit-urile și publicarea modificărilor (`S11-R9`) rămân de făcut de utilizator.
