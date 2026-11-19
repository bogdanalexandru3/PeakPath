# Jurnal AI - Etapa 7

## Context
Am consultat asistența AI pentru clarificări tehnice legate de tratarea răspunsurilor HTTP și pentru organizarea stilurilor CSS din interfață.

## Ajutor oferit
- Recomandări pentru paleta de culori și contrastul elementelor vizuale din `App.css` (adaptarea nuanțelor pentru temele dark și light).
- Clarificare privind tratarea codului de stare HTTP `204 No Content` în funcția comună `request` (prevenirea excepției `Unexpected end of JSON input` pe răspunsurile fără corp).
- Asistență la formatarea tabelului de verificare al Etapei 7 din `README.md`.

## Verificare
- `npm run lint` a trecut fără avertismente sau erori.
- `npm run build` a compilat fără probleme.
- Formularul validează câmpurile, trimite cererea POST pe server, iar adăugarea, bifarea și ștergerea rezistă la reîncărcarea paginii.
