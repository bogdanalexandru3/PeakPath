-- Schema PeakPath, Etapa 11
-- Rulează automat la prima pornire a containerului de MariaDB
-- (montat în /docker-entrypoint-initdb.d prin docker-compose.yml)

-- Fără această linie, diacriticele se pot salva greșit
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS peakpath
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE peakpath;

DROP TABLE IF EXISTS trasee;
DROP TABLE IF EXISTS masive;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE masive (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE trasee (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  masiv_id INT UNSIGNED NULL,
  titlu VARCHAR(100) NOT NULL,
  parcurs BOOLEAN NOT NULL DEFAULT FALSE,
  dificultate ENUM('ușor', 'mediu', 'dificil') NOT NULL DEFAULT 'mediu',
  durata VARCHAR(40) NULL,
  diferenta_nivel VARCHAR(100) NULL,
  altitudine_max VARCHAR(100) NULL,
  sezon_optim VARCHAR(100) NULL,
  echipament VARCHAR(255) NULL,
  descriere TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_trasee_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_trasee_masiv
    FOREIGN KEY (masiv_id) REFERENCES masive (id) ON DELETE SET NULL,
  INDEX idx_trasee_user (user_id)
);

-- Date inițiale: masive montane (a doua tabelă / categorii)
INSERT INTO masive (nume) VALUES
  ('Piatra Craiului'),
  ('Bucegi'),
  ('Făgăraș'),
  ('Piatra Mare'),
  ('Parâng'),
  ('Munții Vâlcan'),
  ('Munții Căpățânii'),
  ('Retezat'),
  ('Munții Apuseni'),
  ('Ceahlău');

-- Utilizatori demo, parola pentru amândoi: parola123 (hash bcrypt, cost 10, salt-uri diferite)
INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Ana Demo', 'ana@peakpath.local',
   '$2b$10$CvkVlwjpNyFr4VwPejl8mOvzlyz0WZG4Lv6kIZfUFJF4zWOy7VcxC'),
  (2, 'Bogdan Demo', 'bogdan@peakpath.local',
   '$2b$10$J17YluFV107zKGUPWjZgXeeoLeAuFCBDOafPPjHhA/N.88hWuBSVy');

-- Date inițiale: trasee montane separate pe utilizator (10 pentru Ana, 10 pentru Bogdan)
INSERT INTO trasee (
  user_id, masiv_id, titlu, parcurs, dificultate,
  durata, diferenta_nivel, altitudine_max, sezon_optim, echipament, descriere
) VALUES
  (
    1, 1, 'Creasta Pietrei Craiului', TRUE, 'dificil',
    '10 — 12 ore', '+1350 m / -1350 m', '2238 m (Vârful La Om)', 'Iulie — Octombrie (vreme stabilă)',
    'Bocanci tehnici de aderență, cască de alpinism, trusă prim-ajutor, lanternă frontală, minim 3L apă, hrană energizantă',
    'Unul dintre cele mai spectaculoase și tehnice trasee de creastă din Carpați. Parcurgerea lamei zimțate de calcar necesită pași siguri, rezistență fizică și atenție deosebită la pasajele expuse.'
  ),
  (
    1, 2, 'Cabana Mălăiești', TRUE, 'ușor',
    '3.5 — 4.5 ore', '+750 m', '1720 m (Cabana Mălăiești)', 'Tot timpul anului',
    'Bocanci de drumeție 3 sezoane, jachetă impermeabilă și antivânt, bețe de trekking, apă 1.5L, lanternă frontală',
    'Drumeție clasică și pitorească prin valea glaciară Mălăiești, accesibilă pasionaților de munte de toate nivelurile. Cabana este așezată spectaculos într-o căldare glaciară impunătoare.'
  ),
  (
    1, 3, 'Vârful Moldoveanu', TRUE, 'dificil',
    '7 — 9 ore', '+1250 m / -1250 m', '2544 m (Acoperișul României)', 'Iulie — Septembrie',
    'Bocanci de munte rigizi cu talpă profilată, mănuși pentru lanțuri, pelerină de ploaie, jachetă termică, 2.5L apă',
    'Ascensiune către cel mai înalt punct din România (2544 m). Traseul prin Valea Rea oferă peisaje alpine dramatice.'
  ),
  (
    1, 2, 'Vârful Omu', TRUE, 'mediu',
    '5.5 — 7 ore', '+1550 m', '2505 m (Cabana Omu)', 'Iunie — Octombrie',
    'Bocanci de munte, bețe de trekking, protecție solară, ochelari UV, jachetă antivânt, 2L apă',
    'Traseu montan de anduranță prin pitoreasca Vale a Cerbului până pe cel mai înalt vârf din Masivul Bucegi, unde se află stația meteorologică și Cabana Omu.'
  ),
  (
    1, 4, 'Canionul 7 Scări', TRUE, 'ușor',
    '2.5 — 3.5 ore', '+350 m', '1050 m', 'Mai — Noiembrie (în programul de vizitare)',
    'Încălțăminte cu aderență excelentă pe suprafețe umede, pelerină subțire impermeabilă pentru cascade, apă 1L',
    'Defileu spectaculos săpat în calcar jurasic de pârâul Șipoaia, prevăzut cu nouă scări metalice și pasarele amenajate lângă cascade tumultoase.'
  ),
  (
    1, 3, 'Fereastra Mare a Sâmbetei', FALSE, 'mediu',
    '5 — 6.5 ore', '+1450 m / -1450 m', '2188 m (Fereastra Mare a Sâmbetei)', 'Iunie — Octombrie',
    'Bocanci montani cu susținere a gleznei, bețe telescopice de trekking, jachetă hardshell impermeabilă, trusă, apă 2L',
    'Urcare susținută din Valea Sâmbetei, trecând pe la Cabana Valea Sâmbetei (1401 m) până în creasta principală a Masivului Făgăraș, la Fereastra Mare.'
  ),
  (
    1, 3, 'Vârful Vânătoarea lui Buteanu', TRUE, 'mediu',
    '3.5 — 4.5 ore', '+520 m / -520 m', '2507 m', 'Iulie — Octombrie',
    'Bocanci de munte cu aderență pe stâncă, jachetă împotriva rafalelor reci de creastă, apă 1.5L, lanternă frontală',
    'Unul dintre cele mai accesibile vârfuri de peste 2500 m din România, cu plecare de la Bâlea Lac prin Șaua Capra și Șaua Văiuga, oferind o panoramă copleșitoare asupra crestelor Făgărașului.'
  ),
  (
    1, 3, 'Vârful Negoiu prin Strunga Doamnei', FALSE, 'dificil',
    '8 — 10 ore', '+1200 m / -1200 m', '2535 m (Al doilea vârf al României)', 'Iulie — Septembrie (fără zăpadă pe lespezi)',
    'Bocanci tehnici rigizi de creastă, cască de alpinism, mănuși pentru lanțuri metalice, lanternă frontală, 3L apă, trusă',
    'O expediție alpină emblematică ce pornește de la Bâlea Lac, trece pe la Lacul Călțun (2135 m) și refugiu, depășind pasajul aerian al Strungii Doamnei către al doilea cel mai înalt vârf din România.'
  ),
  (
    1, 3, 'Lacul Călțun și Șaua Paltinului', TRUE, 'mediu',
    '4.5 — 5.5 ore', '+650 m / -650 m', '2135 m (Lacul Călțun)', 'Iunie — Octombrie',
    'Bocanci montani cu talpă aderentă, bețe de trekking, jachetă softshell/hardshell, ochelari de soare, apă 2L',
    'Traseu montan de o frumusețe sălbatică între Bâlea Lac și căldarea glaciară Călțun. Lacul străjuiește la poalele abruptului Negoiului, oferind un peisaj autentic de înaltă altitudine carpatină.'
  ),
  (
    1, NULL, 'Plimbare de recunoaștere fără masiv', FALSE, 'ușor',
    '2 — 3 ore', '+250 m', '950 m', 'Tot timpul anului',
    'Încălțăminte comodă de drumeție, apă 1L, jachetă ușoară',
    'Traseu de antrenament fără masiv alocat, inclus pentru a ilustra păstrarea înregistrărilor cu categorie NULL prin LEFT JOIN.'
  ),
  (
    2, 5, 'Vârful Parângu Mare', FALSE, 'dificil',
    '7 — 9 ore', '+1100 m / -1100 m', '2519 m (Cel mai înalt vârf din Parâng)', 'Iulie — Octombrie',
    'Bocanci tehnici de anduranță, jachetă antivânt și fleece călduros, bețe telescopice, minim 3L apă, gustări energizante',
    'Traseu de creastă alpină veritabilă pe culmea Parângului, traversând Vârful Cârja (2405 m) și custuri ascuțite până pe Parângu Mare, cu vedere panoramică asupra lacurilor glaciare Mija și Roșiile.'
  ),
  (
    2, 5, 'Căldarea Glaciară și Lacul Gâlcescu', TRUE, 'mediu',
    '5 — 6.5 ore', '+700 m / -700 m', '2150 m (Pasul Păcile)', 'Iunie — Octombrie',
    'Bocanci impermeabili de munte, bețe de trekking, jachetă de ploaie, filtru/pastile de apă, trusă de prim-ajutor',
    'O drumeție de vis în Parângul gorjean către cel mai întins lac glaciar din masiv (3.2 ha). Zona este rezervație naturală de o sălbăticie rară, înconjurată de jnepeniș, cascade repezi și zade seculare.'
  ),
  (
    2, 5, 'Vârful Păpușa și Pasul Urdele', TRUE, 'ușor',
    '2 — 3 ore', '+350 m / -350 m', '2135 m (Vârful Păpușa)', 'Mai — Octombrie (în sezonul Transalpinei)',
    'Pantofi tehnici de trekking sau bocanci ușori, jachetă windstopper, apă 1.5L, cremă de protecție solară',
    'Traseu accesibil și extrem de fotogenic cu plecare de pe Transalpina din zona Rânca. Oferă o priveliște de 360 de grade asupra reliefului montan din Gorj, Vâlcea și creasta Parângului.'
  ),
  (
    2, 6, 'Cheile Sohodolului', TRUE, 'ușor',
    '2 — 3 ore', '+150 m', '450 m', 'Tot timpul anului (recomandat primăvara și toamna)',
    'Încălțăminte confortabilă de plimbare sau pantofi sport, apă 1L, aparat foto, ochelari de soare',
    'Una dintre marile comori carstice ale județului Gorj. Râul Sohodol străpunge pereți masivi de calcar, dăltuind peșteri uimitoare (Peștera Popii), tunele naturale și faimoasa arcadă de piatră „Nările”.'
  ),
  (
    2, 7, 'Cheile Oltețului și Peștera Polovragi', FALSE, 'ușor',
    '2 — 2.5 ore', '+180 m', '670 m', 'Tot timpul anului',
    'Încălțăminte sport cu aderență bună, jachetă ușoară pentru răcoarea din interiorul peșterii (9°C constant), apă',
    'Cele mai înguste chei săpate în stâncă din Europa, unde pereții verticali se apropie la doar 3-4 metri deasupra apelor învolburate ale Oltețului. Drumeția include Peștera lui Zamolxe și mănăstirea Polovragi din Gorj.'
  ),
  (
    2, 8, 'Lacul Bucura și Vârful Peleaga', FALSE, 'dificil',
    '8 — 10 ore', '+1150 m / -1150 m', '2509 m (Vârful Peleaga)', 'Iulie — Septembrie',
    'Bocanci tehnici de stâncă, jachetă hardshell impermeabilă, trusă de prim-ajutor, bețe de trekking, minim 2.5L apă',
    'Inima Parcului Național Retezat. Plecând de la Poiana Pelegii, traseul ajunge la magnificul Lac Bucura (cel mai mare lac glaciar din România) și urcă pe acoperișul Retezatului, Vârful Peleaga.'
  ),
  (
    2, 9, 'Circuitul Cetăților Ponorului', TRUE, 'mediu',
    '4.5 — 6 ore', '+450 m / -450 m', '1100 m', 'Iunie — Octombrie (exclusiv pe vreme uscată)',
    'Bocanci impermeabili cu aderență ridicată pe stâncă umedă, lanternă frontală performantă, mănuși pentru cabluri',
    'Cea mai grandioasă formațiune carstic-speologică a României. Trei doline gigantice, un portal monumental de piatră înalt de peste 70 de metri, balcoane aeriene deasupra prăpastiei și un râu subteran impunător.'
  ),
  (
    2, 10, 'Vârful Toaca și Cascada Duruitoarea', FALSE, 'mediu',
    '5.5 — 7 ore', '+1050 m / -1050 m', '1904 m (Vârful Toaca)', 'Mai — Octombrie',
    'Bocanci de drumeție montană, bețe telescopice, jachetă impermeabilă și antivânt, 2L apă, pelerină',
    'Pe muntele sacru Ceahlău: traseul vizitează spectaculoasa Cascadă Duruitoarea (cădere de 25m), traversează păduri bătrâne de brad și culminează cu ascensiunea celor peste 500 de trepte ale scării metalice spre Vârful Toaca.'
  ),
  (
    2, 7, 'Cascada Scoruș', TRUE, 'ușor',
    '1.5 — 2 ore', '+220 m', '700 m', 'Aprilie — Noiembrie (magnifică primăvara)',
    'Pantofi sport de drumeție sau bocanci ușori, foiță subțire impermeabilă, apă 1L',
    'O incursiune plăcută și răcoroasă prin pădurea de fag din valea pârâului Bucureasa. Cascada Scoruș este considerată cea mai înaltă cascadă cu cădere unică de apă din țară (peste 100 de metri înălțime totală).'
  ),
  (
    2, 5, 'Cheile Jiețului și Valea Mija', FALSE, 'ușor',
    '2 — 3 ore', '+300 m', '1100 m', 'Tot timpul anului',
    'Pantofi de trekking cu talpă profilată, jachetă antivânt lejeră, apă 1L, cameră foto',
    'Defileu spectaculos săpat în stâncă de apele Jiețului la granița dintre Parâng și Vâlcan. Pereții abrupți de calcar, ochiurile limpezi de păstrăv și cascadele mici creează o atmosferă de sălbăticie relaxantă.'
  );
