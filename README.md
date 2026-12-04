# Religionsresan

Religionskunskap för åk 7–9: kristendom, judendom, islam, hinduism och buddhism – centrala tankegångar,
heliga skrifter, högtider, gudshus, ritualer och variation inom varje tradition – samt sekulära
livsåskådningar som humanism och ateism. Saklig och neutral: appen beskriver vad företrädare för
traditionerna tror och gör.

## Stationerna
1. **Sortera** – dra symboler, skrifter, högtider och begrepp till rätt tradition (sex lådor, inklusive sekulärt). 8 kort ur en bank på 47.
2. **Jämför** – två traditioner: gäller påståendet den ena, den andra eller båda? 6 påståenden ur 24.
3. **Högtidskalendern** – dra högtiden till en månad då den firas, eller till ”Flyttar runt genom året” (islams månkalender). 7 högtider ur 19.
4. **Besöket** – två gudshus av fem (synagoga, moské, kyrka, mandir, buddhistiskt tempel): hitta föremålen i rummet. 8 uppgifter.
5. **Riktningar** – para ihop riktningar (katolsk, sunni, reformjudendom, theravada, vishnuism, humanism …) med det som kännetecknar dem. 8 ur 16.
6. **Slutquiz** – 8 frågor ur 28, med förklaring efter varje svar.

Efter ett fel visas alltid en förklaring. Varje omgång slutar med ett resultat och stjärnor som sparas på enheten.

## Läroplanen (Lgr22, religionskunskap 7–9)
- **RE.7-9.1.2** Centrala tankegångar inom kristendom, islam, judendom, hinduism och buddhism.
- **RE.7-9.1.3** Likheter och skillnader i religiösa tolkningar och praktiker mellan och inom olika religioner. Huvudinriktningar inom kristendom och andra religioner.
- **RE.7-9.1.4** Tolkning av och samtal om religiös och livsåskådningsmässig symbolik och mening i Bibeln och andra religiösa urkunder, samt i ritualer och estetiska uttryck.
- **RE.7-9.1.6** Orientering om sekulära livsåskådningar och livshållningar, till exempel humanism och ateism.

Samma id står i `curriculum.json` och i appens vy ”Till läraren”.

## Filerna
- `app.js` – innehållet och stationerna. `core.js` – Skolappars motor (stationer, stjärnor, ljud, resultat), oförändrad.
- `index.html`, `style.css`, `icon.svg`, `manifest.webmanifest`.

Ren HTML, CSS och JavaScript utan byggsteg. Inga externa anrop utom Skolappars kodsnutt `kotten.js`.
Symbolerna och gudshusen är ritade i koden som SVG.
