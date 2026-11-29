import { Router } from "express";
import { parseId, valideazaTraseu } from "../validation.js";

const router = Router();

// Etapa 9: datele stau în memorie și se pierd la repornire (Etapa 10 le mută în MariaDB)
let trasee = [
  {
    id: 1,
    titlu: "Creasta Pietrei Craiului",
    masiv: "Piatra Craiului",
    dificultate: "dificil",
    durata: "10 — 12 ore",
    diferentaNivel: "+1350 m / -1350 m",
    altitudineMax: "2238 m (Vârful La Om)",
    sezonOptim: "Iulie — Octombrie (vreme stabilă)",
    echipament: "Bocanci tehnici de aderență, cască de alpinism, trusă prim-ajutor, lanternă frontală, minim 3L apă, hrană energizantă",
    descriere: "Unul dintre cele mai spectaculoase și tehnice trasee de creastă din Carpați. Parcurgerea lamei zimțate de calcar necesită pași siguri, rezistență fizică și atenție deosebită la pasajele expuse.",
    parcurs: true,
  },
  {
    id: 2,
    titlu: "Cabana Mălăiești",
    masiv: "Bucegi",
    dificultate: "ușor",
    durata: "3.5 — 4.5 ore",
    diferentaNivel: "+750 m",
    altitudineMax: "1720 m (Cabana Mălăiești)",
    sezonOptim: "Tot timpul anului",
    echipament: "Bocanci de drumeție 3 sezoane, jachetă impermeabilă și antivânt, bețe de trekking, apă 1.5L, lanternă frontală",
    descriere: "Drumeție clasică și pitorească prin valea glaciară Mălăiești, accesibilă pasionaților de munte de toate nivelurile. Cabana este așezată spectaculos într-o căldare glaciară impunătoare.",
    parcurs: true,
  },
  {
    id: 3,
    titlu: "Vârful Moldoveanu",
    masiv: "Făgăraș",
    dificultate: "dificil",
    durata: "7 — 9 ore",
    diferentaNivel: "+1250 m / -1250 m",
    altitudineMax: "2544 m (Acoperișul României)",
    sezonOptim: "Iulie — Septembrie",
    echipament: "Bocanci de munte rigizi cu talpă profilată, mănuși pentru lanțuri, pelerină de ploaie, jachetă termică, 2.5L apă",
    descriere: "Ascensiune către cel mai înalt punct din România (2544 m). Traseul prin Valea Rea oferă peisaje alpine dramatice.",
    parcurs: true,
  },
  {
    id: 4,
    titlu: "Vârful Omu",
    masiv: "Bucegi",
    dificultate: "mediu",
    durata: "5.5 — 7 ore",
    diferentaNivel: "+1550 m",
    altitudineMax: "2505 m (Cabana Omu)",
    sezonOptim: "Iunie — Octombrie",
    echipament: "Bocanci de munte, bețe de trekking, protecție solară, ochelari UV, jachetă antivânt, 2L apă",
    descriere: "Traseu montan de anduranță prin pitoreasca Vale a Cerbului până pe cel mai înalt vârf din Masivul Bucegi, unde se află stația meteorologică și Cabana Omu.",
    parcurs: true,
  },
  {
    id: 5,
    titlu: "Canionul 7 Scări",
    masiv: "Piatra Mare",
    dificultate: "ușor",
    durata: "2.5 — 3.5 ore",
    diferentaNivel: "+350 m",
    altitudineMax: "1050 m",
    sezonOptim: "Mai — Noiembrie (în programul de vizitare)",
    echipament: "Încălțăminte cu aderență excelentă pe suprafețe umede, pelerină subțire impermeabilă pentru cascade, apă 1L",
    descriere: "Defileu spectaculos săpat în calcar jurasic de pârâul Șipoaia, prevăzut cu nouă scări metalice și pasarele amenajate lângă cascade tumultoase.",
    parcurs: true,
  },
  {
    id: 6,
    titlu: "Fereastra Mare a Sâmbetei",
    masiv: "Făgăraș",
    dificultate: "mediu",
    durata: "5 — 6.5 ore",
    diferentaNivel: "+1450 m / -1450 m",
    altitudineMax: "2188 m (Fereastra Mare a Sâmbetei)",
    sezonOptim: "Iunie — Octombrie",
    echipament: "Bocanci montani cu susținere a gleznei, bețe telescopice de trekking, jachetă hardshell impermeabilă, trusă, apă 2L",
    descriere: "Urcare susținută din Valea Sâmbetei, trecând pe la Cabana Valea Sâmbetei (1401 m) până în creasta principală a Masivului Făgăraș, la Fereastra Mare.",
    parcurs: false,
  },
  {
    id: 7,
    titlu: "Vârful Vânătoarea lui Buteanu",
    masiv: "Făgăraș",
    dificultate: "mediu",
    durata: "3.5 — 4.5 ore",
    diferentaNivel: "+520 m / -520 m",
    altitudineMax: "2507 m",
    sezonOptim: "Iulie — Octombrie",
    echipament: "Bocanci de munte cu aderență pe stâncă, jachetă împotriva rafalelor reci de creastă, apă 1.5L, lanternă frontală",
    descriere: "Unul dintre cele mai accesibile vârfuri de peste 2500 m din România, cu plecare de la Bâlea Lac prin Șaua Capra și Șaua Văiuga, oferind o panoramă copleșitoare asupra crestelor Făgărașului.",
    parcurs: true,
  },
  {
    id: 8,
    titlu: "Vârful Negoiu prin Strunga Doamnei",
    masiv: "Făgăraș",
    dificultate: "dificil",
    durata: "8 — 10 ore",
    diferentaNivel: "+1200 m / -1200 m",
    altitudineMax: "2535 m (Al doilea vârf al României)",
    sezonOptim: "Iulie — Septembrie (fără zăpadă pe lespezi)",
    echipament: "Bocanci tehnici rigizi de creastă, cască de alpinism, mănuși pentru lanțuri metalice, lanternă frontală, 3L apă, trusă",
    descriere: "O expediție alpină emblematică ce pornește de la Bâlea Lac, trece pe la Lacul Călțun (2135 m) și refugiu, depășind pasajul aerian al Strungii Doamnei către al doilea cel mai înalt vârf din România.",
    parcurs: false,
  },
  {
    id: 9,
    titlu: "Lacul Călțun și Șaua Paltinului",
    masiv: "Făgăraș",
    dificultate: "mediu",
    durata: "4.5 — 5.5 ore",
    diferentaNivel: "+650 m / -650 m",
    altitudineMax: "2135 m (Lacul Călțun)",
    sezonOptim: "Iunie — Octombrie",
    echipament: "Bocanci montani cu talpă aderentă, bețe de trekking, jachetă softshell/hardshell, ochelari de soare, apă 2L",
    descriere: "Traseu montan de o frumusețe sălbatică între Bâlea Lac și căldarea glaciară Călțun. Lacul străjuiește la poalele abruptului Negoiului, oferind un peisaj autentic de înaltă altitudine carpatină.",
    parcurs: true,
  },
  {
    id: 10,
    titlu: "Vârful Parângu Mare",
    masiv: "Parâng",
    dificultate: "dificil",
    durata: "7 — 9 ore",
    diferentaNivel: "+1100 m / -1100 m",
    altitudineMax: "2519 m (Cel mai înalt vârf din Parâng)",
    sezonOptim: "Iulie — Octombrie",
    echipament: "Bocanci tehnici de anduranță, jachetă antivânt și fleece călduros, bețe telescopice, minim 3L apă, gustări energizante",
    descriere: "Traseu de creastă alpină veritabilă pe culmea Parângului, traversând Vârful Cârja (2405 m) și custuri ascuțite până pe Parângu Mare, cu vedere panoramică asupra lacurilor glaciare Mija și Roșiile.",
    parcurs: false,
  },
  {
    id: 11,
    titlu: "Căldarea Glaciară și Lacul Gâlcescu",
    masiv: "Parâng",
    dificultate: "mediu",
    durata: "5 — 6.5 ore",
    diferentaNivel: "+700 m / -700 m",
    altitudineMax: "2150 m (Pasul Păcile)",
    sezonOptim: "Iunie — Octombrie",
    echipament: "Bocanci impermeabili de munte, bețe de trekking, jachetă de ploaie, filtru/pastile de apă, trusă de prim-ajutor",
    descriere: "O drumeție de vis în Parângul gorjean către cel mai întins lac glaciar din masiv (3.2 ha). Zona este rezervație naturală de o sălbăticie rară, înconjurată de jnepeniș, cascade repezi și zade seculare.",
    parcurs: true,
  },
  {
    id: 12,
    titlu: "Vârful Păpușa și Pasul Urdele",
    masiv: "Parâng",
    dificultate: "ușor",
    durata: "2 — 3 ore",
    diferentaNivel: "+350 m / -350 m",
    altitudineMax: "2135 m (Vârful Păpușa)",
    sezonOptim: "Mai — Octombrie (în sezonul Transalpinei)",
    echipament: "Pantofi tehnici de trekking sau bocanci ușori, jachetă windstopper, apă 1.5L, cremă de protecție solară",
    descriere: "Traseu accesibil și extrem de fotogenic cu plecare de pe Transalpina din zona Rânca. Oferă o priveliște de 360 de grade asupra reliefului montan din Gorj, Vâlcea și creasta Parângului.",
    parcurs: true,
  },
  {
    id: 13,
    titlu: "Cheile Sohodolului",
    masiv: "Munții Vâlcan",
    dificultate: "ușor",
    durata: "2 — 3 ore",
    diferentaNivel: "+150 m",
    altitudineMax: "450 m",
    sezonOptim: "Tot timpul anului (recomandat primăvara și toamna)",
    echipament: "Încălțăminte confortabilă de plimbare sau pantofi sport, apă 1L, aparat foto, ochelari de soare",
    descriere: "Una dintre marile comori carstice ale județului Gorj. Râul Sohodol străpunge pereți masivi de calcar, dăltuind peșteri uimitoare (Peștera Popii), tunele naturale și faimoasa arcadă de piatră „Nările”.",
    parcurs: true,
  },
  {
    id: 14,
    titlu: "Cheile Oltețului și Peștera Polovragi",
    masiv: "Munții Căpățânii",
    dificultate: "ușor",
    durata: "2 — 2.5 ore",
    diferentaNivel: "+180 m",
    altitudineMax: "670 m",
    sezonOptim: "Tot timpul anului",
    echipament: "Încălțăminte sport cu aderență bună, jachetă ușoară pentru răcoarea din interiorul peșterii (9°C constant), apă",
    descriere: "Cele mai înguste chei săpate în stâncă din Europa, unde pereții verticali se apropie la doar 3-4 metri deasupra apelor învolburate ale Oltețului. Drumeția include Peștera lui Zamolxe și mănăstirea Polovragi din Gorj.",
    parcurs: false,
  },
  {
    id: 15,
    titlu: "Lacul Bucura și Vârful Peleaga",
    masiv: "Retezat",
    dificultate: "dificil",
    durata: "8 — 10 ore",
    diferentaNivel: "+1150 m / -1150 m",
    altitudineMax: "2509 m (Vârful Peleaga)",
    sezonOptim: "Iulie — Septembrie",
    echipament: "Bocanci tehnici de stâncă, jachetă hardshell impermeabilă, trusă de prim-ajutor, bețe de trekking, minim 2.5L apă",
    descriere: "Inima Parcului Național Retezat. Plecând de la Poiana Pelegii, traseul ajunge la magnificul Lac Bucura (cel mai mare lac glaciar din România) și urcă pe acoperișul Retezatului, Vârful Peleaga.",
    parcurs: false,
  },
  {
    id: 16,
    titlu: "Circuitul Cetăților Ponorului",
    masiv: "Munții Apuseni",
    dificultate: "mediu",
    durata: "4.5 — 6 ore",
    diferentaNivel: "+450 m / -450 m",
    altitudineMax: "1100 m",
    sezonOptim: "Iunie — Octombrie (exclusiv pe vreme uscată)",
    echipament: "Bocanci impermeabili cu aderență ridicată pe stâncă umedă, lanternă frontală performantă, mănuși pentru cabluri",
    descriere: "Cea mai grandioasă formațiune carstic-speologică a României. Trei doline gigantice, un portal monumental de piatră înalt de peste 70 de metri, balcoane aeriene deasupra prăpastiei și un râu subteran impunător.",
    parcurs: true,
  },
  {
    id: 17,
    titlu: "Vârful Toaca și Cascada Duruitoarea",
    masiv: "Ceahlău",
    dificultate: "mediu",
    durata: "5.5 — 7 ore",
    diferentaNivel: "+1050 m / -1050 m",
    altitudineMax: "1904 m (Vârful Toaca)",
    sezonOptim: "Mai — Octombrie",
    echipament: "Bocanci de drumeție montană, bețe telescopice, jachetă impermeabilă și antivânt, 2L apă, pelerină",
    descriere: "Pe muntele sacru Ceahlău: traseul vizitează spectaculoasa Cascadă Duruitoarea (cădere de 25m), traversează păduri bătrâne de brad și culminează cu ascensiunea celor peste 500 de trepte ale scării metalice spre Vârful Toaca.",
    parcurs: false,
  },
  {
    id: 18,
    titlu: "Cascada Scoruș",
    masiv: "Munții Căpățânii",
    dificultate: "ușor",
    durata: "1.5 — 2 ore",
    diferentaNivel: "+220 m",
    altitudineMax: "700 m",
    sezonOptim: "Aprilie — Noiembrie (magnifică primăvara)",
    echipament: "Pantofi sport de drumeție sau bocanci ușori, foiță subțire impermeabilă, apă 1L",
    descriere: "O incursiune plăcută și răcoroasă prin pădurea de fag din valea pârâului Bucureasa. Cascada Scoruș este considerată cea mai înaltă cascadă cu cădere unică de apă din țară (peste 100 de metri înălțime totală).",
    parcurs: true,
  },
  {
    id: 19,
    titlu: "Cheile Jiețului și Valea Mija",
    masiv: "Parâng",
    dificultate: "ușor",
    durata: "2 — 3 ore",
    diferentaNivel: "+300 m",
    altitudineMax: "1100 m",
    sezonOptim: "Tot timpul anului",
    echipament: "Pantofi de trekking cu talpă profilată, jachetă antivânt lejeră, apă 1L, cameră foto",
    descriere: "Defileu spectaculos săpat în stâncă de apele Jiețului la granița dintre Parâng și Vâlcan. Pereții abrupți de calcar, ochiurile limpezi de păstrăv și cascadele mici creează o atmosferă de sălbăticie relaxantă.",
    parcurs: false,
  },
];

let nextId = 20;

// Validează :id și găsește elementul, sau răspunde cu 400 / 404
function gasesteIndex(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "ID invalid" });
    return -1;
  }
  const index = trasee.findIndex((t) => t.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Traseul nu există" });
  }
  return index;
}

// GET /trasee
router.get("/", (req, res) => {
  res.json(trasee);
});

// GET /trasee/:id
router.get("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  res.json(trasee[index]);
});

// POST /trasee
router.post("/", (req, res) => {
  const { erori, date } = valideazaTraseu(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  const traseu = { id: nextId++, ...date };
  trasee.push(traseu);
  res.status(201).json(traseu);
});

// PATCH /trasee/:id (modificare parțială)
router.patch("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  const { erori, date } = valideazaTraseu(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  trasee[index] = { ...trasee[index], ...date };
  res.json(trasee[index]);
});

// DELETE /trasee/:id
router.delete("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  trasee.splice(index, 1);
  res.status(204).end();
});

export default router;
