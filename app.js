'use strict';
// Religionsresan – the content and the five stations. core.js (stations, stars, sound, result) stays as it is.
// The tone is factual and neutral: the app says what followers of a tradition believe and do, never what is true.

// ---------- The traditions ----------
const TRAD = {
  K: { name: 'Kristendom', of: 'kristen\u00addomen' },
  J: { name: 'Judendom', of: 'juden\u00addomen' },
  I: { name: 'Islam', of: 'islam' },
  H: { name: 'Hinduism', of: 'hinduis\u00admen' },
  B: { name: 'Buddhism', of: 'buddhis\u00admen' },
  S: { name: 'Sekulärt', of: 'en sekulär livsåskådning' },
};
// Simple flat symbols, drawn here so they look the same on every device
function sym(r) {
  const c = 'var(--brand)';
  const star = (cx, cy, R) => Array.from({ length: 10 }, (_, k) => { const a = -Math.PI / 2 + k * Math.PI / 5; const rr = k % 2 ? R * 0.42 : R; return `${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`; }).join(' ');
  const body = {
    K: `<rect x="17" y="4" width="6" height="32" rx="1.5" fill="${c}"/><rect x="9" y="12" width="22" height="6" rx="1.5" fill="${c}"/>`,
    J: `<g fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"><polygon points="20,4 34,28 6,28"/><polygon points="20,36 6,12 34,12"/></g>`,
    I: `<path d="M18 7A13 13 0 1 0 18 33A7 13 0 0 1 18 7Z" fill="${c}"/><polygon points="${star(28, 20, 6)}" fill="${c}"/>`,
    H: `<text x="20" y="31" font-size="30" text-anchor="middle" fill="${c}" font-family="system-ui,sans-serif">ॐ</text>`,
    B: `<g stroke="${c}" stroke-width="2.6" fill="none"><circle cx="20" cy="20" r="14"/>${Array.from({ length: 8 }, (_, k) => { const a = k * Math.PI / 4; return `<line x1="${(20 + 4 * Math.cos(a)).toFixed(1)}" y1="${(20 + 4 * Math.sin(a)).toFixed(1)}" x2="${(20 + 14 * Math.cos(a)).toFixed(1)}" y2="${(20 + 14 * Math.sin(a)).toFixed(1)}"/>`; }).join('')}</g><circle cx="20" cy="20" r="4" fill="${c}"/>`,
    S: `<circle cx="20" cy="11" r="6.5" fill="${c}"/><path d="M7 36c0-9 5.5-15.5 13-15.5S33 27 33 36Z" fill="${c}"/>`,
  }[r];
  return `<svg class="sym" viewBox="0 0 40 40" aria-hidden="true">${body}</svg>`;
}

// ---------- Station 1: sort symbols, texts and terms ----------
// [term, kind, tradition, explanation]
const SORT = [
  ['Korset', 'symbol', 'K', 'Korset påminner om att Jesus dog på ett kors och, enligt kristen tro, uppstod på påskdagen.'],
  ['Fisken (ichthys)', 'symbol', 'K', 'De första kristna använde fisken som tecken. Det grekiska ordet ichthys bildar begynnelsebokstäverna i ”Jesus Kristus, Guds son, Frälsare”.'],
  ['Nya testamentet', 'skrift', 'K', 'Nya testamentet handlar om Jesus och de första kristna. Med Gamla testamentet bildar det den kristna Bibeln.'],
  ['Dopet', 'ritual', 'K', 'Genom dopet blir man medlem i en kristen kyrka. Många döps som små barn, andra som vuxna.'],
  ['Nattvarden', 'ritual', 'K', 'I nattvarden delar man bröd och vin till minne av Jesus sista måltid med lärjungarna.'],
  ['Treenigheten', 'tro', 'K', 'Kristna tror på en Gud som är Fader, Son och helig Ande.'],
  ['Påsk', 'högtid', 'K', 'Påsken är den viktigaste kristna högtiden: Jesus död och uppståndelse.'],
  ['Konfirmation', 'ritual', 'K', 'Konfirmationen bekräftar dopet. I Svenska kyrkan konfirmeras många när de är runt 14–15 år.'],
  ['Davidsstjärnan', 'symbol', 'J', 'Davidsstjärnan är i dag judendomens mest kända symbol och finns i Israels flagga.'],
  ['Menoran', 'symbol', 'J', 'Den sjuarmade ljusstaken fanns i templet i Jerusalem och är en av judendomens äldsta symboler.'],
  ['Toran', 'skrift', 'J', 'Toran, de fem Moseböckerna, är kärnan i Tanach, den hebreiska Bibeln. Den läses ur handskrivna rullar i synagogan.'],
  ['Talmud', 'skrift', 'J', 'Talmud är rabbinernas samlade tolkningar och diskussioner av Toran.'],
  ['Sabbaten', 'högtid', 'J', 'Sabbaten är veckans vilodag, från fredag kväll till lördag kväll.'],
  ['Bar och bat mitzva', 'ritual', 'J', 'När en pojke fyller 13 och en flicka 12 blir de religiöst myndiga: bar mitzva och bat mitzva.'],
  ['Pesach', 'högtid', 'J', 'Pesach minns uttåget ur Egypten, när Mose ledde israeliterna ut ur slaveriet.'],
  ['Kosher', 'begrepp', 'J', 'Kosher betyder ungefär ”lämplig”. Matreglerna säger till exempel att man inte blandar kött och mjölk.'],
  ['Kippa', 'begrepp', 'J', 'Kippan är en liten kalott som många judiska män bär, särskilt vid bön, som ett tecken på respekt för Gud.'],
  ['Halvmånen och stjärnan', 'symbol', 'I', 'Halvmånen och stjärnan används ofta som symbol för islam, till exempel på moskéer och flaggor, men har ingen roll i själva läran.'],
  ['Koranen', 'skrift', 'I', 'Muslimer ser Koranen som Guds ord, uppenbarat för profeten Muhammed på arabiska.'],
  ['Hadith', 'skrift', 'I', 'Hadith är berättelser om vad profeten Muhammed sa och gjorde – vägledning vid sidan av Koranen.'],
  ['Shahada', 'tro', 'I', 'Shahada är trosbekännelsen: ”Det finns ingen gud utom Gud, och Muhammed är Guds sändebud.” Den första av de fem pelarna.'],
  ['Ramadan', 'högtid', 'I', 'Under fastemånaden ramadan äter och dricker man inte från gryning till solnedgång.'],
  ['Hajj', 'ritual', 'I', 'Hajj är pilgrimsfärden till Mecka, en av de fem pelarna. Den som kan ska göra den minst en gång i livet.'],
  ['Id al-fitr', 'högtid', 'I', 'Id al-fitr är högtiden som avslutar fastemånaden ramadan.'],
  ['Halal', 'begrepp', 'I', 'Halal betyder tillåtet. Ordet används bland annat om mat.'],
  ['Om', 'symbol', 'H', 'Om är en helig stavelse som läses vid bön och meditation.'],
  ['Vedaskrifterna', 'skrift', 'H', 'Vedaskrifterna är hinduismens äldsta heliga texter, skrivna på sanskrit.'],
  ['Bhagavadgita', 'skrift', 'H', 'I Bhagavadgita talar guden Krishna med krigaren Arjuna om plikt och vägen till befrielse.'],
  ['Brahman', 'tro', 'H', 'Brahman är den gudomliga verklighet som allt är en del av. Många gudar ses som uttryck för Brahman.'],
  ['Atman', 'tro', 'H', 'Atman är människans innersta själ. Många hinduer menar att atman till sist är ett med Brahman.'],
  ['Moksha', 'tro', 'H', 'Moksha är befrielsen från kretsloppet av återfödelser – livets yttersta mål.'],
  ['Divali', 'högtid', 'H', 'Divali är ljusfesten i oktober eller november, då ljuset firas som segrare över mörkret.'],
  ['Puja', 'ritual', 'H', 'Puja är tillbedjan med bön, ljus, blommor och offergåvor – hemma eller i templet.'],
  ['Ganesha', 'begrepp', 'H', 'Ganesha är guden med elefanthuvud, som tar bort hinder. Många ber till honom inför något nytt.'],
  ['Dharmahjulet', 'symbol', 'B', 'Hjulet med åtta ekrar står för Buddhas lära och den åttafaldiga vägen.'],
  ['De fyra ädla sanningarna', 'tro', 'B', 'Buddhas första lära: livet innehåller lidande, lidandet har en orsak (begäret), det kan upphöra, och vägen dit är den åttafaldiga vägen.'],
  ['Den åttafaldiga vägen', 'tro', 'B', 'Åtta råd: rätt syn, tanke, tal, handling, levnadssätt, strävan, uppmärksamhet och meditation.'],
  ['Nirvana', 'tro', 'B', 'Nirvana är när begäret har slocknat och kretsloppet av återfödelser är brutet.'],
  ['Tripitaka', 'skrift', 'B', 'Tripitaka, ”de tre korgarna”, är de äldsta samlade texterna om Buddhas lära.'],
  ['Sangha', 'begrepp', 'B', 'Sangha är gemenskapen av munkar och nunnor. Buddha, dharma (läran) och sangha kallas de tre juvelerna.'],
  ['Vesak', 'högtid', 'B', 'Vid Vesak firar många buddhister Buddhas födelse, upplysning och död.'],
  ['Dalai lama', 'begrepp', 'B', 'Dalai lama är den andliga ledaren inom tibetansk buddhism.'],
  ['Humanism', 'livsåskådning', 'S', 'Sekulär humanism bygger ett gott liv på förnuft, vetenskap och medmänsklighet – utan tro på någon gud.'],
  ['Ateism', 'hållning', 'S', 'Ateism betyder att man inte tror att det finns någon gud.'],
  ['Agnosticism', 'hållning', 'S', 'En agnostiker menar att man inte kan veta om det finns en gud eller inte.'],
  ['Borgerlig vigsel', 'ritual', 'S', 'En borgerlig vigsel är ett bröllop utan religiös ceremoni, inför en vigselförrättare som utsetts av staten.'],
  ['Namngivningsfest', 'ritual', 'S', 'En namngivningsfest välkomnar ett nyfött barn utan religiös ceremoni – ett sekulärt alternativ till dop.'],
];

// ---------- Station 2: compare two traditions ----------
// [statement, the traditions it is true of, a short note]
const FACTS = [
  ['Tror på en enda Gud', 'KJI', 'Kristendom, judendom och islam är monoteistiska och kallas ofta de abrahamitiska religionerna.'],
  ['Abraham ses som en stamfader i tron', 'KJI', 'Abraham (Ibrahim på arabiska) är en viktig gestalt i alla tre.'],
  ['Mose räknas som en stor profet', 'KJI', 'Mose (Musa på arabiska) finns med i Bibeln och i Koranen.'],
  ['Jerusalem är en helig stad', 'KJI', 'Jerusalem är heligt för judar, kristna och muslimer.'],
  ['Jesus ses som Guds son', 'K', 'I islam är Jesus (Isa) en stor profet men inte Guds son. Inom judendomen ses han inte som Messias.'],
  ['Gud är Fader, Son och helig Ande', 'K', 'Läran om treenigheten är kristen. Judendom och islam betonar att Gud är en.'],
  ['Söndagen är den vanliga gudstjänstdagen', 'K', 'De flesta kristna firar gudstjänst på söndagen, uppståndelsens dag.'],
  ['Veckans vilodag är sabbaten, fredag kväll till lördag kväll', 'J', 'Sabbaten är judendomens vilodag.'],
  ['Bön tre gånger om dagen är tradition', 'J', 'Judisk tradition har morgon-, eftermiddags- och kvällsbön.'],
  ['Bön fem gånger om dagen', 'I', 'Bönen (salat) fem gånger om dagen är en av islams fem pelare.'],
  ['Matregler: till exempel inget griskött', 'JI', 'Judendomen har kosher och islam halal. Båda förbjuder griskött.'],
  ['Muhammed ses som den siste profeten', 'I', 'Muslimer ser Muhammed som Guds sista sändebud.'],
  ['Fasta en hel månad från gryning till solnedgång', 'I', 'Det är ramadan, en av islams fem pelare.'],
  ['Mecka är den heligaste staden', 'I', 'I Mecka står Kaba, och dit vänder sig muslimer när de ber.'],
  ['Den viktigaste skriften läses på arabiska', 'I', 'Koranen uppenbarades på arabiska enligt islam, och den läses på arabiska vid bön.'],
  ['Tron på återfödelse (samsara)', 'HB', 'Både hinduism och buddhism lär att livet är ett kretslopp av födelse, död och återfödelse.'],
  ['Karma: handlingar får följder, också i kommande liv', 'HB', 'Karma finns i båda traditionerna.'],
  ['Meditation är en viktig väg mot befrielse', 'HB', 'Meditation och yoga har en central plats i båda.'],
  ['Målet kallas moksha', 'H', 'Moksha är hinduismens ord för befrielsen från samsara.'],
  ['Målet kallas nirvana', 'B', 'Nirvana är buddhismens ord för när begäret slocknat och återfödelserna upphör.'],
  ['Många gudar ses som uttryck för en gudomlig verklighet', 'H', 'Inom hinduismen dyrkas många gudar, ofta som uttryck för Brahman.'],
  ['Ingen skapargud står i centrum', 'B', 'Buddha lärde ut en väg ur lidandet, inte tron på en skapargud.'],
  ['Grundaren Siddharta Gautama levde i Nordindien', 'B', 'Siddharta Gautama blev Buddha, ”den vaknade”, för omkring 2 500 år sedan.'],
  ['Floden Ganges är helig', 'H', 'Många hinduer badar i Ganges, och staden Varanasi vid floden är en viktig pilgrimsort.'],
];
const PAIRS = ['KJ', 'KI', 'JI', 'HB'];

// ---------- Station 3: holidays in the calendar ----------
// [holiday, tradition, months (1–12) or 'move', explanation]
const MONTHS = ['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december'];
const FEASTS = [
  ['Jul', 'K', [12, 1], 'Jesu födelse firas den 25 december – i många ortodoxa kyrkor den 7 januari.'],
  ['Påsk', 'K', [3, 4], 'Påskdagen är söndagen efter första fullmånen efter vårdagjämningen, i västkyrkan mellan 22 mars och 25 april.'],
  ['Trettondedag jul', 'K', [1], 'Den 6 januari minns man de vise männen som kom till Jesus.'],
  ['Allhelgona', 'K', [10, 11], 'I Sverige firas allhelgona lördagen mellan 31 oktober och 6 november. Man minns de döda och tänder ljus på gravarna.'],
  ['Lucia', 'K', [12], 'Den 13 december – en svensk tradition med rötter i ett katolskt helgon, Lucia.'],
  ['Pesach', 'J', [3, 4], 'Den judiska kalendern följer både månen och solen. Pesach börjar vid fullmånen i mars eller april.'],
  ['Rosh hashana', 'J', [9, 10], 'Det judiska nyåret firas i september eller oktober.'],
  ['Jom kippur', 'J', [9, 10], 'Försoningsdagen kommer tio dagar efter nyåret, i september eller oktober. Man fastar och ber om förlåtelse.'],
  ['Hanukka', 'J', [11, 12], 'Ljusfesten börjar i slutet av november eller i december. Ett ljus till tänds varje kväll i åtta dagar.'],
  ['Tisha be-av', 'J', [7, 8], 'Sorgedagen för templets förstörelse infaller i juli eller augusti.'],
  ['Ramadan', 'I', 'move', 'Den islamiska kalendern följer bara månen och är omkring 11 dagar kortare än vårt år. Därför flyttar ramadan bakåt genom årstiderna – ett helt varv på ungefär 33 år.'],
  ['Id al-fitr', 'I', 'move', 'Id al-fitr avslutar ramadan. Den islamiska månkalendern gör att högtiden flyttar runt genom hela året.'],
  ['Id al-adha', 'I', 'move', 'Offerfesten firas under pilgrimsfärden till Mecka. Månkalendern gör att den flyttar runt genom året.'],
  ['Ashura', 'I', 'move', 'Ashura infaller den tionde dagen i den islamiska månaden muharram – och flyttar därför runt genom året.'],
  ['Divali', 'H', [10, 11], 'Ljusfesten Divali firas vid nymånen i oktober eller november.'],
  ['Holi', 'H', [2, 3], 'Färgfesten Holi firas vid fullmånen i februari eller mars, när våren kommer i Indien.'],
  ['Navaratri', 'H', [9, 10], 'Nio nätter till gudinnan Durgas ära, i september eller oktober.'],
  ['Raksha bandhan', 'H', [7, 8], 'Syskonens högtid, i juli eller augusti: en syster knyter ett band om sin brors handled.'],
  ['Vesak', 'B', [4, 5, 6], 'Vesak firas vid fullmånen i maj i de flesta länder, ibland i april eller juni.'],
];

// ---------- Station 4: places of worship ----------
// Each place: a drawing with hotspots (id, hit rectangle, drawing) and tasks (id, what to find, name, explanation)
const PLACES = [
  { id: 'synagoga', name: 'Synagogan', manners: 'Att tänka på: män brukar täcka huvudet, till exempel med en kippa. Gudstjänsten hålls ofta på sabbaten.',
    wall: '#efe6d6', floor: '#d9c7a6',
    spots: [
      ['aron', [150, 58, 100, 110], '<rect x="160" y="70" width="80" height="90" rx="5" fill="#7a2e3a"/><rect x="160" y="150" width="80" height="8" fill="#d4a73a"/><path d="M180 112v-22a8 8 0 0 1 16 0v22zM204 112v-22a8 8 0 0 1 16 0v22z" fill="#e9d79b"/>'],
      ['nertamid', [172, 0, 56, 56], '<line x1="200" y1="0" x2="200" y2="30" stroke="#8b6136" stroke-width="2"/><circle cx="200" cy="38" r="14" fill="#f6d78a" opacity=".5"/><circle cx="200" cy="38" r="8" fill="#e9a93a"/>'],
      ['bima', [125, 172, 150, 74], '<rect x="140" y="208" width="120" height="30" rx="4" fill="#a07a4a"/><rect x="165" y="184" width="70" height="26" rx="3" fill="#8b6136"/><rect x="182" y="176" width="36" height="10" rx="3" fill="#f3ead2" stroke="#8b6136"/>'],
      ['menora', [18, 40, 104, 130], '<g fill="none" stroke="#c9952e" stroke-width="5" stroke-linecap="round"><line x1="70" y1="80" x2="70" y2="152"/><path d="M58 80Q58 125 70 125Q82 125 82 80"/><path d="M46 80Q46 135 70 135Q94 135 94 80"/><path d="M34 80Q34 145 70 145Q106 145 106 80"/></g><rect x="52" y="150" width="36" height="9" rx="3" fill="#c9952e"/><g fill="#e9a93a">' + [34, 46, 58, 70, 82, 94, 106].map((x) => `<ellipse cx="${x}" cy="71" rx="3.5" ry="6"/>`).join('') + '</g>'],
      ['laktare', [282, 28, 114, 104], '<g fill="#7d8b99">' + [305, 330, 355, 380].map((x) => `<circle cx="${x}" cy="70" r="8"/><rect x="${x - 9}" y="77" width="18" height="16" rx="6"/>`).join('') + '</g><rect x="288" y="92" width="108" height="10" fill="#8b6136"/><g stroke="#8b6136" stroke-width="3">' + [296, 312, 328, 344, 360, 376, 392].map((x) => `<line x1="${x}" y1="80" x2="${x}" y2="92"/>`).join('') + '</g><line x1="288" y1="80" x2="396" y2="80" stroke="#8b6136" stroke-width="3"/>'],
    ],
    tasks: [
      ['aron', 'skåpet där Torarullarna förvaras', 'Aron ha-kodesh, Torahskåpet', 'Det står vid den vägg som vetter mot Jerusalem. Ett förhänge hänger framför.'],
      ['nertamid', 'ljuset som alltid ska lysa', 'Ner tamid, den eviga lampan', 'Den påminner om ljuset i templet i Jerusalem och om att Gud alltid är närvarande.'],
      ['bima', 'platsen där Toran läses upp', 'Bima', 'Från biman läses Toran högt. Under ett år läses hela Toran, avsnitt för avsnitt.'],
      ['menora', 'den sjuarmade ljusstaken', 'Menoran', 'Menoran fanns i templet i Jerusalem och är en av judendomens äldsta symboler.'],
      ['laktare', 'där kvinnorna sitter i en ortodox synagoga', 'Kvinnoläktaren', 'I ortodoxa synagogor sitter kvinnor och män åtskilda. I reformsynagogor sitter alla tillsammans – en skillnad inom judendomen.'],
    ] },
  { id: 'moske', name: 'Moskén', manners: 'Att tänka på: man tar av sig skorna. Kvinnor brukar täcka håret när de besöker en moské.',
    wall: '#eef0ea', floor: '#cfd8c8',
    spots: [
      ['mihrab', [162, 40, 76, 128], '<path d="M172 162V88a28 28 0 0 1 56 0v74z" fill="#2f5f73"/><path d="M182 162V94a18 18 0 0 1 36 0v68z" fill="#d9b45a"/>'],
      ['minbar', [242, 50, 74, 118], '<path d="M248 162v-12h12v-12h12v-12h12v-12h12v48z" fill="#8b6136"/><rect x="288" y="72" width="22" height="42" fill="none" stroke="#8b6136" stroke-width="4"/><path d="M286 72q13-18 26 0z" fill="#2f5f73"/>'],
      ['kalligrafi', [28, 34, 116, 74], '<rect x="38" y="44" width="96" height="54" rx="6" fill="#2f5f73"/><path d="M50 78q8-18 16 0t16 0t16 0t16 0" fill="none" stroke="#e2c16b" stroke-width="3.5" stroke-linecap="round"/><circle cx="62" cy="60" r="3" fill="#e2c16b"/><circle cx="104" cy="60" r="3" fill="#e2c16b"/><line x1="122" y1="56" x2="122" y2="88" stroke="#e2c16b" stroke-width="3.5"/>'],
      ['mattor', [16, 180, 262, 66], [0, 1, 2, 3, 4].map((i) => `<rect x="${26 + i * 50}" y="190" width="40" height="50" rx="4" fill="#9a3b3b"/><path d="M${34 + i * 50} 232v-24a12 12 0 0 1 24 0v24z" fill="none" stroke="#e2c16b" stroke-width="2.5"/>`).join('')],
      ['wudu', [288, 172, 108, 74], '<rect x="298" y="206" width="90" height="30" rx="5" fill="#9fb7c4"/><g fill="#6f8794">' + [312, 334, 356, 378].map((x) => `<rect x="${x - 3}" y="184" width="6" height="14"/>`).join('') + '</g><g fill="#3d84b8">' + [312, 334, 356, 378].map((x) => `<ellipse cx="${x}" cy="203" rx="2" ry="3.5"/>`).join('') + '</g>'],
    ],
    tasks: [
      ['mihrab', 'nischen som visar riktningen mot Mecka', 'Mihrab', 'Mihraben visar qibla, riktningen mot Kaba i Mecka. Alla som ber vänder sig dit.'],
      ['minbar', 'trappan där imamen predikar vid fredagsbönen', 'Minbar, predikstolen', 'Från minbaren håller imamen fredagspredikan.'],
      ['kalligrafi', 'utsmyckningen som finns i stället för bilder av människor och djur', 'Arabisk kalligrafi', 'I moskéer finns inga bilder av människor eller djur. Väggarna pryds av text ur Koranen och geometriska mönster.'],
      ['mattor', 'där man står i rader och ber', 'Bönemattorna', 'Man ber i raka rader, axel mot axel, vända mot Mecka. Inga bänkar – bönen innehåller både stående, bugningar och nedfall.'],
      ['wudu', 'där man tvättar sig före bönen', 'Tvagningsplatsen (wudu)', 'Före bönen tvättar man bland annat händer, mun, ansikte och fötter – en rening inför mötet med Gud.'],
    ] },
  { id: 'kyrka', name: 'Kyrkan', manners: 'Att tänka på: kyrkan är ofta öppen för besökare. Man talar tyst om en gudstjänst eller ett dop pågår.',
    wall: '#f2efe8', floor: '#cdbb9c',
    spots: [
      ['altare', [150, 70, 100, 106], '<g fill="#c9952e"><rect x="196" y="78" width="8" height="46" rx="2"/><rect x="183" y="90" width="34" height="8" rx="2"/></g><rect x="160" y="132" width="80" height="40" rx="3" fill="#fff" stroke="#b9ad97" stroke-width="2"/><rect x="190" y="132" width="20" height="40" fill="#7a2e3a"/><g fill="#efe3c3"><rect x="166" y="116" width="6" height="16"/><rect x="228" y="116" width="6" height="16"/></g><g fill="#e9a93a"><ellipse cx="169" cy="112" rx="3" ry="5"/><ellipse cx="231" cy="112" rx="3" ry="5"/></g>'],
      ['predikstol', [24, 40, 100, 132], '<rect x="44" y="44" width="62" height="10" rx="3" fill="#6d4a2a"/><path d="M48 84h54l-6 34H54z" fill="#8b6136"/><rect x="70" y="118" width="10" height="44" fill="#6d4a2a"/><path d="M104 162l-16-36h8l16 36z" fill="#a07a4a"/>'],
      ['dopfunt', [282, 160, 100, 86], '<ellipse cx="330" cy="186" rx="34" ry="11" fill="#b9c7cf"/><path d="M296 186q34 34 68 0z" fill="#d6dde1"/><rect x="322" y="200" width="16" height="30" fill="#d6dde1"/><rect x="306" y="228" width="48" height="10" rx="3" fill="#b9c7cf"/>'],
      ['orgel', [272, 10, 120, 112], '<rect x="280" y="98" width="104" height="20" rx="3" fill="#8b6136"/><g fill="#c8ccd2" stroke="#9aa1a9">' + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const h = 40 + Math.abs(3.5 - i) * 12; return `<rect x="${286 + i * 12}" y="${98 - h}" width="9" height="${h}" rx="4"/>`; }).join('') + '</g>'],
      ['ljus', [126, 182, 140, 64], '<rect x="140" y="214" width="112" height="24" rx="4" fill="#6d4a2a"/><g fill="#fff">' + [152, 170, 188, 206, 224, 242].map((x) => `<rect x="${x - 5}" y="204" width="10" height="10" rx="2"/>`).join('') + '</g><g fill="#e9a93a">' + [152, 170, 206, 242].map((x) => `<ellipse cx="${x}" cy="198" rx="3" ry="5"/>`).join('') + '</g>'],
    ],
    tasks: [
      ['altare', 'bordet där nattvarden firas', 'Altaret', 'Vid altaret firas nattvarden med bröd och vin, till minne av Jesus sista måltid. I en ortodox kyrka döljs altaret bakom en ikonvägg.'],
      ['predikstol', 'den upphöjda platsen där prästen predikar', 'Predikstolen', 'Från predikstolen förklarar prästen en bibeltext. Den sitter högt så att alla ska höra.'],
      ['dopfunt', 'platsen där man döps', 'Dopfunten', 'Vid dopet öser prästen vatten över huvudet. Vissa kyrkor döper vuxna genom att de sänks helt ner i vatten.'],
      ['orgel', 'instrumentet som spelar till psalmerna', 'Orgeln', 'Psalmsång till orgel är en stor del av gudstjänsten i många kyrkor.'],
      ['ljus', 'där besökare tänder ett ljus för någon', 'Ljusbäraren', 'Många tänder ett ljus som en bön eller för att minnas någon – också människor som inte ser sig som troende.'],
    ] },
  { id: 'mandir', name: 'Hindutemplet (mandir)', manners: 'Att tänka på: man tar av sig skorna innan man går in. Ofta får besökare smaka prasad, mat som först offrats.',
    wall: '#f6ead8', floor: '#e0c9a3',
    spots: [
      ['murti', [148, 20, 104, 150], '<path d="M160 166V70l40-44 40 44v96z" fill="#c4572f"/><rect x="172" y="76" width="56" height="90" rx="26" fill="#f6ead8"/><circle cx="200" cy="100" r="11" fill="#2f5f73"/><path d="M184 160q0-46 16-46t16 46z" fill="#2f5f73"/><path d="M184 124q16 14 32 0" fill="none" stroke="#f08a24" stroke-width="5" stroke-dasharray="2 4" stroke-linecap="round"/>'],
      ['klocka', [20, 4, 84, 106], '<line x1="62" y1="4" x2="62" y2="40" stroke="#8b6136" stroke-width="3"/><path d="M42 84q0-44 20-44t20 44z" fill="#c9952e"/><rect x="38" y="82" width="48" height="7" rx="3" fill="#a87a22"/><circle cx="62" cy="94" r="5" fill="#a87a22"/>'],
      ['arti', [148, 176, 104, 70], '<ellipse cx="200" cy="222" rx="40" ry="12" fill="#c9952e"/><ellipse cx="200" cy="218" rx="34" ry="8" fill="#e2c16b"/><rect x="192" y="204" width="16" height="10" rx="3" fill="#a87a22"/><ellipse cx="200" cy="196" rx="5" ry="9" fill="#f08a24"/><ellipse cx="200" cy="199" rx="2.5" ry="4.5" fill="#f6d78a"/>'],
      ['offer', [278, 90, 110, 80], '<rect x="286" y="138" width="94" height="10" rx="3" fill="#8b6136"/><rect x="294" y="148" width="8" height="18" fill="#8b6136"/><rect x="364" y="148" width="8" height="18" fill="#8b6136"/><circle cx="306" cy="128" r="10" fill="#f08a24"/><circle cx="326" cy="126" r="12" fill="#e9c23a"/><circle cx="346" cy="128" r="10" fill="#f08a24"/><g fill="#d9476b"><circle cx="366" cy="122" r="6"/><circle cx="370" cy="132" r="6"/><circle cx="360" cy="131" r="6"/></g>'],
      ['skor', [290, 182, 104, 64], '<g fill="#4a4a4a">' + [304, 336, 368].map((x) => `<ellipse cx="${x}" cy="214" rx="7" ry="15"/><ellipse cx="${x + 15}" cy="216" rx="7" ry="15"/>`).join('') + '</g>'],
    ],
    tasks: [
      ['murti', 'gudabilden i templets helgedom', 'Murti, gudabilden', 'Många hinduer menar att gudomen är närvarande i murtin. Den smyckas, får mat och blommor och tas om hand som en gäst.'],
      ['klocka', 'det man ringer i när man kommer in', 'Klockan', 'Man ringer i klockan för att visa att man kommit och för att samla tankarna inför bönen.'],
      ['arti', 'lampan som svängs framför gudabilden', 'Arti-lampan', 'Vid arti svängs en låga framför murtin medan man sjunger. Efteråt för många händerna över lågan och sedan mot ansiktet.'],
      ['offer', 'offergåvorna', 'Offergåvor', 'Frukt, blommor och sötsaker offras under puja. Efteråt delas en del ut till besökarna som prasad.'],
      ['skor', 'det man lämnar vid dörren', 'Skorna', 'Skorna lämnas utanför – templet räknas som en ren plats.'],
    ] },
  { id: 'tempel', name: 'Buddhistiska templet', manners: 'Att tänka på: skorna av, och peka inte med fötterna mot Buddhastatyn. Många bugar tre gånger när de kommer in.',
    wall: '#efe9dd', floor: '#cfb890',
    spots: [
      ['buddha', [138, 20, 124, 156], '<circle cx="200" cy="74" r="44" fill="#f2dfa0"/><circle cx="200" cy="66" r="17" fill="#c9952e"/><path d="M162 152q0-64 38-64t38 64z" fill="#c9952e"/><ellipse cx="200" cy="150" rx="46" ry="10" fill="#a87a22"/><path d="M160 166q40-18 80 0z" fill="#d9476b"/>'],
      ['rokelse', [36, 128, 88, 116], '<path d="M50 214h60l-8 22H58z" fill="#8b6136"/><g stroke="#7a2e3a" stroke-width="2.5"><line x1="74" y1="214" x2="70" y2="170"/><line x1="80" y1="214" x2="80" y2="166"/><line x1="86" y1="214" x2="90" y2="170"/></g><path d="M80 160c-8-8 8-14 0-22s8-12 0-20" fill="none" stroke="#9aa1a9" stroke-width="2.5" stroke-linecap="round"/>'],
      ['blommor', [280, 112, 100, 104], '<path d="M314 210h32l-4-36h-24z" fill="#3f7fa0"/><g stroke="#3f7a5c" stroke-width="3"><line x1="330" y1="174" x2="318" y2="138"/><line x1="330" y1="174" x2="330" y2="128"/><line x1="330" y1="174" x2="344" y2="140"/></g><g fill="#f08a24"><circle cx="318" cy="134" r="8"/><circle cx="344" cy="136" r="8"/></g><circle cx="330" cy="124" r="9" fill="#e9c23a"/>'],
      ['kuddar', [128, 186, 144, 60], [160, 200, 240].map((x) => `<ellipse cx="${x}" cy="222" rx="17" ry="9" fill="#7a2e3a"/><ellipse cx="${x}" cy="218" rx="15" ry="6" fill="#9a3b3b"/>`).join('')],
      ['flaggor', [6, 4, 126, 56], '<path d="M10 14q60 22 118 4" fill="none" stroke="#6d4a2a" stroke-width="1.5"/>' + ['#3d6fb8', '#ffffff', '#c0402a', '#3f8a5c', '#e9c23a', '#3d6fb8', '#ffffff', '#c0402a'].map((f, i) => `<rect x="${16 + i * 14}" y="${18 + Math.sin(i / 7 * Math.PI) * 7}" width="11" height="16" fill="${f}" stroke="#bbb" stroke-width=".5"/>`).join('')],
    ],
    tasks: [
      ['buddha', 'statyn som påminner om läraren och hans lära', 'Buddhastatyn', 'Buddha ses inte som en gud. Statyn påminner om Buddha och hans lära, och många bugar för att visa respekt.'],
      ['rokelse', 'det som tänds som offer och doftar', 'Rökelse', 'Rökelse tänds som en gåva och en påminnelse om att allt förändras – röken försvinner.'],
      ['blommor', 'gåvan som vissnar – en påminnelse om att allt är förgängligt', 'Blommorna', 'Blommor som vissnar påminner om förgänglighet: allt förändras, ingenting är beständigt.'],
      ['kuddar', 'där man sitter och mediterar', 'Meditationskuddarna', 'Meditation är en central del av den åttafaldiga vägen.'],
      ['flaggor', 'flaggorna som ska sprida goda önskningar med vinden', 'Böneflaggor', 'Böneflaggor hör framför allt till tibetansk buddhism. Vinden tänks föra böner och goda önskningar ut i världen.'],
    ] },
];

// ---------- Station 5: branches within the traditions ----------
// [branch, within, what is typical, more]
const BRANCHES = [
  ['Katolska kyrkan', 'kristendom', 'Påven i Rom är kyrkans överhuvud.', 'Den största kristna kyrkan i världen.'],
  ['Ortodoxa kyrkan', 'kristendom', 'Ikoner, heliga bilder, har en central plats i gudstjänsten.', 'Stor bland annat i Grekland, Ryssland och Etiopien.'],
  ['Protestantiska kyrkor', 'kristendom', 'Uppstod ur reformationen på 1500-talet: Bibeln är den högsta auktoriteten.', 'Martin Luther var en av reformatorerna. Svenska kyrkan är evangelisk-luthersk.'],
  ['Pingströrelsen', 'kristendom', 'Betonar den helige Andes gåvor, som tungotal, och döper den som själv bekänner sin tro.', 'En av de snabbast växande kristna rörelserna i världen.'],
  ['Sunni', 'islam', 'Den största riktningen. Följer sunna, profetens sätt att leva.', 'Omkring 85–90 procent av världens muslimer är sunniter.'],
  ['Shia', 'islam', 'Menar att Ali, Muhammeds kusin och svärson, var den rätte efterträdaren.', 'Shiamuslimer är flest i bland annat Iran och Irak.'],
  ['Sufism', 'islam', 'En mystisk inriktning som söker närhet till Gud genom dikt, musik och dans.', 'De virvlande dervischerna är ett känt exempel.'],
  ['Ortodox judendom', 'judendom', 'Följer de religiösa lagarna strikt; män och kvinnor sitter åtskilda i synagogan.', 'Sabbatens regler hålls noga.'],
  ['Reformjudendom', 'judendom', 'Anpassar traditionen till det moderna samhället – kvinnor kan bli rabbiner.', 'Växte fram i Tyskland på 1800-talet.'],
  ['Theravada', 'buddhism', '”De äldres lära” – vanligast i Sri Lanka, Thailand och Myanmar.', 'Munkarnas väg mot nirvana står i centrum.'],
  ['Mahayana', 'buddhism', 'Betonar bodhisattvor som hjälper andra – vanligast i Kina, Japan och Korea.', 'Zen är en riktning inom mahayana.'],
  ['Tibetansk buddhism', 'buddhism', 'Leds andligt av Dalai lama.', 'Kallas också vajrayana.'],
  ['Vishnuism', 'hinduism', 'Dyrkar Vishnu, som visar sig på jorden som bland annat Krishna och Rama.', 'Den största riktningen inom hinduismen.'],
  ['Shivaism', 'hinduism', 'Dyrkar Shiva, förstörelsens och förnyelsens gud, som den högste.', 'Shiva avbildas ofta som dansare eller asket.'],
  ['Humanism', 'sekulär livsåskådning', 'Bygger livet på förnuft, vetenskap och alla människors lika värde – utan gud.', 'I Sverige finns föreningen Humanisterna.'],
  ['Ateism', 'sekulär hållning', 'Ett svar på en enda fråga: det finns ingen gud.', 'Ateism är ingen hel livsåskådning – en ateist kan till exempel vara humanist.'],
];

// ---------- The final quiz: [question, right, three wrong, explanation] ----------
const BANK = [
  ['Vad kallas judendomens gudshus?', 'Synagoga', 'Moské', 'Mandir', 'Kyrka', 'Synagoga betyder ungefär ”samlingsplats”. Där ber man, läser Toran och studerar.'],
  ['Vilken skrift ser muslimer som Guds ord?', 'Koranen', 'Tanach', 'Vedaskrifterna', 'Tripitaka', 'Koranen uppenbarades enligt islam för Muhammed under drygt 20 år.'],
  ['Vad betyder namnet Buddha?', 'Den vaknade', 'Den heliga', 'Den förste', 'Den starke', 'Siddharta Gautama kallas Buddha, ”den vaknade”, efter sin upplysning.'],
  ['Vad menas med samsara?', 'Kretsloppet av födelse, död och återfödelse', 'Befrielsen från lidandet', 'En helig flod i Indien', 'En bön vid soluppgången', 'Både hinduism och buddhism vill bryta samsara – målet kallas moksha respektive nirvana.'],
  ['Vilken högtid minns uttåget ur Egypten?', 'Pesach', 'Jom kippur', 'Hanukka', 'Rosh hashana', 'Vid sedermåltiden på pesach berättas om hur Mose ledde israeliterna ut ur slaveriet.'],
  ['Vad firar kristna på påskdagen?', 'Att Jesus uppstod från de döda', 'Jesu födelse', 'Den helige Andes ankomst', 'De vise männens besök', 'Påskdagen är kristendomens största högtid. Den helige Ande firas på pingst.'],
  ['Vad är en agnostiker?', 'Någon som menar att man inte kan veta om Gud finns', 'Någon som tror på många gudar', 'Någon som är säker på att Gud inte finns', 'Någon som har bytt religion', 'Den som är säker på att det inte finns någon gud kallas ateist.'],
  ['Vad bygger sekulär humanism ett gott liv på?', 'Förnuft, vetenskap och medmänsklighet', 'Heliga skrifter', 'En profets regler', 'Tron på återfödelse', 'Humanismen är en livsåskådning utan tro på gud.'],
  ['Vilken kyrka har påven som överhuvud?', 'Katolska kyrkan', 'Ortodoxa kyrkan', 'Svenska kyrkan', 'Pingströrelsen', 'Påven är biskop i Rom och leder den katolska kyrkan.'],
  ['Vad skiljer i grunden shia från sunni?', 'Synen på vem som skulle leda efter Muhammed', 'Vilken bok som är helig', 'Om man fastar under ramadan', 'Om man tror på en Gud', 'Båda har Koranen, fastar och tror på en Gud. Shia menar att Ali var den rätte efterträdaren.'],
  ['Vilka är de tre juvelerna i buddhismen?', 'Buddha, dharma och sangha', 'Brahman, atman och moksha', 'Tora, Talmud och Tanach', 'Tro, hopp och kärlek', 'Buddha är läraren, dharma läran och sangha gemenskapen.'],
  ['Vad kallas pilgrimsfärden till Mecka?', 'Hajj', 'Zakat', 'Salat', 'Sawm', 'Zakat är allmosor, salat bön och sawm fasta – alla tillhör de fem pelarna.'],
  ['På vilket språk skrevs Vedaskrifterna?', 'Sanskrit', 'Hebreiska', 'Arabiska', 'Latin', 'Sanskrit är ett gammalt indiskt språk och hinduismens heliga språk.'],
  ['Hur gammal är en judisk pojke vid sin bar mitzva?', '13 år', '7 år', '15 år', '18 år', 'Pojkar blir religiöst myndiga vid 13, flickor (bat mitzva) vid 12.'],
  ['Vad står lotusblomman för i buddhism och hinduism?', 'Renhet – den växer ur dyn men blommar ren', 'Krig och styrka', 'Rikedom', 'Död och sorg', 'Lotusen är en bild av hur människan kan bli fri och ren mitt i ett orent liv.'],
  ['Vad kallas Kristendomens Gamla testamente, ungefär, inom judendomen?', 'Tanach', 'Talmud', 'Hadith', 'Mishna', 'Tanach är den hebreiska Bibeln. Kristna kallar i stort sett samma skrifter Gamla testamentet.'],
  ['Vad kallas islams trosbekännelse?', 'Shahada', 'Sunna', 'Sharia', 'Hijra', 'Shahada är den första av de fem pelarna.'],
  ['Vad betyder karma?', 'Att handlingar får följder, också i kommande liv', 'En sorts bön', 'Ett heligt djur', 'Befrielsen från återfödelse', 'Goda handlingar ger gott karma, dåliga ger dåligt – det påverkar nästa liv.'],
  ['Vad är ikoner i en ortodox kyrka?', 'Heliga bilder av Jesus, Maria och helgon', 'Ljusstakar', 'Böneböcker', 'Kyrkklockor', 'Ikonerna ses som fönster mot det heliga. Många kysser dem eller tänder ljus framför dem.'],
  ['Vilken gud kallas ”den som tar bort hinder” inom hinduismen?', 'Ganesha', 'Shiva', 'Brahma', 'Lakshmi', 'Ganesha har elefanthuvud och åkallas ofta före en resa, ett prov eller ett bröllop.'],
  ['Var föddes Siddharta Gautama enligt traditionen?', 'I Lumbini, i dagens Nepal', 'I Mecka', 'I Jerusalem', 'I Peking', 'Han växte upp som prins men lämnade palatset för att söka en väg ut ur lidandet.'],
  ['Mot vad vänder sig muslimer när de ber?', 'Kaba i Mecka', 'Solen', 'Jerusalem', 'Medina', 'Kaba är islams heligaste plats. Riktningen kallas qibla.'],
  ['Vad betyder sekularisering?', 'Att religionen får mindre betydelse i samhället', 'Att fler blir religiösa', 'Att kyrka och stat slås ihop', 'Att man byter religion', 'Sverige är ett exempel: Svenska kyrkan skildes från staten år 2000.'],
  ['Vilken riktning inom judendomen låter kvinnor bli rabbiner?', 'Reformjudendomen', 'Ortodox judendom', 'Ultraortodox judendom', 'Ingen av dem', 'Reformjudendomen anpassar traditionen till det moderna samhället.'],
  ['Vad handlar de fyra ädla sanningarna om?', 'Lidandet, dess orsak och vägen ut ur det', 'Fyra gudar', 'Fyra heliga städer', 'Fyra regler för mat', 'Det var Buddhas första lära efter upplysningen.'],
  ['Vilken religion har flest anhängare i världen?', 'Kristendomen', 'Islam', 'Hinduismen', 'Buddhismen', 'Kristendomen har över två miljarder anhängare, islam är näst störst.'],
  ['I vilket land bor flest hinduer?', 'Indien', 'Nepal', 'Sri Lanka', 'Pakistan', 'Hinduismen uppstod i Indien, där de allra flesta hinduer bor.'],
  ['Vad är Talmud?', 'Rabbinernas tolkningar och diskussioner av Toran', 'Den judiska kalendern', 'Ett judiskt bönehus', 'Sabbatsmåltiden', 'Talmud studeras än i dag och visar att tolkning och diskussion är centralt i judendomen.'],
];

const G = game({ id: 'religionsresan', stations: [
  { id: 'sort', max: 8, start: startSort },
  { id: 'compare', max: 6, start: startCompare },
  { id: 'calendar', max: 7, start: startCalendar },
  { id: 'visit', max: 8, start: startVisit },
  { id: 'branches', max: 8, start: startBranches },
  { id: 'quiz', max: 8, start: startQuiz },
] });
const { feedback, finish, choices } = G;
const pick = (a, n) => shuffle(a).slice(0, n);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// A button that answers a finger at once: on some touch screens the click after a drag gets lost,
// so a touch's pointerup counts too (and the click that may follow is ignored).
function onTap(el, fn) {
  let t = 0;
  el.onpointerup = (e) => { if (e.pointerType === 'touch' && !el.hidden) { t = Date.now(); fn(); } };
  el.onclick = () => { if (Date.now() - t > 700) fn(); };
}

// A card that can be dragged with a finger or a mouse onto a target (anything matching sel).
// A tap on a target does the same – the card on top is always the one placed.
function dragCard(card, sel, onDrop) {
  let id = null; let sx = 0; let sy = 0; let moved = false; let over = null;
  const targetAt = (x, y) => document.elementsFromPoint(x, y).map((e) => e.closest(sel)).find(Boolean) || null;
  const mark = (t) => { if (over === t) return; over?.classList.remove('over'); over = t; over?.classList.add('over'); };
  const reset = () => { card.classList.remove('lift'); card.classList.add('back'); card.style.transform = ''; mark(null); id = null; };
  card.addEventListener('pointerdown', (e) => {
    if (card.classList.contains('placed') || id !== null) return;
    id = e.pointerId; sx = e.clientX; sy = e.clientY; moved = false; card.classList.remove('back'); card.classList.add('lift');
    try { card.setPointerCapture(id); } catch { /* fine */ }
  });
  card.addEventListener('pointermove', (e) => {
    if (e.pointerId !== id) return;
    const dx = e.clientX - sx; const dy = e.clientY - sy; if (Math.hypot(dx, dy) > 6) moved = true;
    card.style.transform = `translate(${dx}px,${dy}px) rotate(${Math.max(-6, Math.min(6, dx / 30))}deg)`;
    mark(targetAt(e.clientX, e.clientY));
  });
  card.addEventListener('pointerup', (e) => {
    if (e.pointerId !== id) return;
    const t = moved ? targetAt(e.clientX, e.clientY) : null; reset(); if (t) onDrop(t);
  });
  card.addEventListener('pointercancel', reset);
}

// A round of cards placed on targets: shared by Sortera, Jämför and Högtidskalendern.
// items: [{ html, fits(target) -> bool, right(target) -> text, wrong(target) -> text, done(target) }]
function cardRound({ sid, items, targetsEl, sel, deck, fb, next, count, endText }) {
  let i = 0; let got = 0; let missed = false; let ready = false;
  next.hidden = true; fb.textContent = ''; fb.className = 'feedback'; targetsEl.hidden = false;
  const show = () => {
    const it = items[i]; missed = false; ready = true; next.hidden = true; fb.textContent = ''; fb.className = 'feedback';
    count.textContent = `${i + 1}/${items.length}`;
    deck.innerHTML = ''; const card = document.createElement('div'); card.className = 'card'; card.innerHTML = it.html;
    card.setAttribute('role', 'group'); card.setAttribute('aria-label', 'Kortet att placera: ' + card.textContent.trim());
    deck.append(card);
    dragCard(card, sel, place);
  };
  function place(t) {
    if (!ready) return; const it = items[i];
    if (it.fits(t)) {
      ready = false; if (!missed) got++;
      deck.querySelector('.card')?.classList.add('placed'); it.done?.(t);
      feedback(fb, true, '✔ ' + it.right(t)); next.hidden = false; next.focus({ preventScroll: true });
    } else {
      missed = true; sk('hint'); t.classList.remove('miss'); void t.offsetWidth; t.classList.add('miss');
      feedback(fb, false, '✘ ' + it.wrong(t));
    }
  }
  targetsEl.querySelectorAll(sel).forEach((t) => { t.onclick = () => place(t); });
  onTap(next, () => {
    i++; if (i < items.length) { show(); return; }
    next.hidden = true; targetsEl.hidden = true; count.textContent = ''; fb.textContent = ''; fb.className = 'feedback';
    finish(sid, got, items.length, deck, endText(got, items.length));
  });
  show();
}
const verdict = (got, n) => got === n ? 'rätt på första försöket – full pott!' : got >= n * 0.7 ? 'rätt på första försöket. Bra!' : 'rätt på första försöket. Kör igen – korten blandas.';

// ---------- Station 1 ----------
function startSort() {
  const order = ['K', 'J', 'I', 'H', 'B', 'S'];
  $('sort-bins').innerHTML = order.map((r) => `<button class="bin" type="button" data-r="${r}" aria-label="${TRAD[r].name}">${sym(r)}<span>${TRAD[r].name}</span><span class="tally"></span></button>`).join('');
  // one card from each tradition, then two more – eight cards, never the same twice
  const first = order.map((r) => pick(SORT.filter((s) => s[2] === r), 1)[0]);
  const rest = pick(SORT.filter((s) => !first.includes(s)), 2);
  const cards = shuffle([...first, ...rest]);
  const tally = {};
  cardRound({ sid: 'sort', targetsEl: $('sort-bins'), sel: '.bin', deck: $('sort-deck'), fb: $('sort-fb'), next: $('sort-next'), count: $('sort-count'),
    endText: verdict,
    items: cards.map(([term, kind, r, why]) => ({
      html: `<div><b>${esc(term)}</b><small>${kind}</small></div>`,
      fits: (t) => t.dataset.r === r,
      right: () => `<b>${esc(term)}</b> hör till ${TRAD[r].of}. ${why}`,
      wrong: (t) => `Inte ${TRAD[t.dataset.r].of}. Så här är det: ${why}`,
      done: (t) => { tally[r] = (tally[r] || 0) + 1; t.querySelector('.tally').textContent = '✔ ' + tally[r]; },
    })) });
}

// ---------- Station 2 ----------
function startCompare() {
  const pair = pick(PAIRS, 1)[0]; const [a, b] = pair;
  const rel = FACTS.filter((f) => f[1].includes(a) || f[1].includes(b));
  const cat = (f) => (f[1].includes(a) && f[1].includes(b) ? 'both' : f[1].includes(a) ? 'a' : 'b');
  // at least one of each kind, then fill up to six
  const chosen = ['a', 'both', 'b'].map((c) => pick(rel.filter((f) => cat(f) === c), 1)[0]).filter(Boolean);
  const facts = shuffle([...chosen, ...pick(rel.filter((f) => !chosen.includes(f)), 6 - chosen.length)]);
  $('compare-task').innerHTML = `<b>${TRAD[a].name}</b> och <b>${TRAD[b].name}</b>: stämmer påståendet för den ena, den andra eller båda?`;
  const label = { a: 'Bara ' + TRAD[a].of, both: 'Båda', b: 'Bara ' + TRAD[b].of };
  $('compare-bins').innerHTML = ['a', 'both', 'b'].map((c) => `<button class="bin ${c === 'both' ? 'both' : ''}" type="button" data-c="${c}">${c === 'a' ? sym(a) : c === 'b' ? sym(b) : '<span class="pair">' + sym(a) + sym(b) + '</span>'}<span>${label[c]}</span><span class="tally"></span></button>`).join('');
  const tally = {};
  const where = (f) => (cat(f) === 'both' ? `både ${TRAD[a].of} och ${TRAD[b].of}` : `bara ${cat(f) === 'a' ? TRAD[a].of : TRAD[b].of}`);
  cardRound({ sid: 'compare', targetsEl: $('compare-bins'), sel: '.bin', deck: $('compare-deck'), fb: $('compare-fb'), next: $('compare-next'), count: $('compare-count'),
    endText: verdict,
    items: facts.map((f) => ({
      html: `<div><b>${esc(f[0])}</b></div>`,
      fits: (t) => t.dataset.c === cat(f),
      right: () => `Det gäller ${where(f)}. ${f[2]}`,
      wrong: () => `Det gäller ${where(f)}. ${f[2]}`,
      done: (t) => { tally[t.dataset.c] = (tally[t.dataset.c] || 0) + 1; t.querySelector('.tally').textContent = '✔ ' + tally[t.dataset.c]; },
    })) });
}

// ---------- Station 3 ----------
function startCalendar() {
  const box = $('calendar-months');
  const season = (m) => (m === 12 || m <= 2 ? 'season-w' : m >= 6 && m <= 8 ? 'season-s' : '');
  box.innerHTML = MONTHS.map((m, k) => `<button class="month ${season(k + 1)}" type="button" data-m="${k + 1}" aria-label="${m}">${m.slice(0, 3)}<small></small></button>`).join('')
    + '<button class="month move" type="button" data-m="move" aria-label="Flyttar runt genom året">↻ Flyttar runt genom året<small></small></button>';
  // seven holidays from at least four traditions, always one that moves
  const moving = pick(FEASTS.filter((f) => f[2] === 'move'), 1);
  const fixed = FEASTS.filter((f) => f[2] !== 'move');
  const byTrad = ['K', 'J', 'H', 'B'].map((r) => pick(fixed.filter((f) => f[1] === r), 1)[0]);
  const feasts = shuffle([...moving, ...byTrad, ...pick(FEASTS.filter((f) => !moving.includes(f) && !byTrad.includes(f)), 2)]);
  const when = (f) => (f[2] === 'move' ? 'flyttar runt genom året' : 'firas i ' + f[2].map((m) => MONTHS[m - 1]).join(' eller '));
  cardRound({ sid: 'calendar', targetsEl: box, sel: '.month', deck: $('calendar-deck'), fb: $('calendar-fb'), next: $('calendar-next'), count: $('calendar-count'),
    endText: verdict,
    items: feasts.map((f) => ({
      html: `${sym(f[1])}<div><b>${esc(f[0])}</b><small>${TRAD[f[1]].name}</small></div>`,
      fits: (t) => (f[2] === 'move' ? t.dataset.m === 'move' : f[2].includes(Number(t.dataset.m))),
      right: () => `${esc(f[0])} ${when(f)}. ${f[3]}`,
      wrong: (t) => `${t.dataset.m === 'move' ? 'Den här flyttar inte runt.' : 'Inte i ' + MONTHS[t.dataset.m - 1] + '.'} ${f[2] === 'move' ? f[3] : 'Ledtråd: ' + f[3]}`,
      done: (t) => { const s = t.querySelector('small'); s.textContent = s.textContent ? s.textContent + ', ' + f[0] : f[0]; },
    })) });
}

// ---------- Station 4 ----------
function startVisit() {
  const places = pick(PLACES, 2); const tasks = places.flatMap((p) => pick(p.tasks, 4).map((t) => ({ p, t })));
  let i = 0; let got = 0; let missed = false; let ready = false; let shown = null;
  const next = $('visit-next'); const fb = $('visit-fb');
  $('visit-scene').hidden = false;
  const draw = (p) => {
    const hot = p.spots.map(([id, [x, y, w, h], art], k) => `<g class="hot" data-id="${id}" role="button" tabindex="0" aria-label="Föremål ${k + 1}">${art}<rect class="hit" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/></g>`).join('');
    $('visit-scene').innerHTML = `<svg viewBox="0 0 400 250" role="img" aria-label="${p.name}, inifrån"><rect width="400" height="180" fill="${p.wall}"/><rect y="176" width="400" height="74" fill="${p.floor}"/>${hot}</svg>`;
    $('visit-place').textContent = p.name; $('visit-manners').textContent = p.manners;
    $('visit-scene').querySelectorAll('.hot').forEach((g) => {
      g.addEventListener('click', () => tap(g));
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(g); } });
    });
  };
  const mark = (g, ok) => {
    g.querySelector('.mark')?.remove(); const r = g.querySelector('.hit');
    const x = +r.getAttribute('x') + +r.getAttribute('width') - 14; const y = +r.getAttribute('y') + 20;
    g.insertAdjacentHTML('beforeend', `<text class="mark" x="${x}" y="${y}" text-anchor="middle" fill="${ok ? '#1f8a6f' : '#c0502a'}">${ok ? '✔' : '✘'}</text>`);
  };
  function tap(g) {
    if (!ready) return; const { p, t } = tasks[i]; const id = g.dataset.id;
    if (id === t[0]) {
      ready = false; if (!missed) got++; g.classList.remove('nope'); g.classList.add('found'); mark(g, true);
      g.setAttribute('aria-label', t[2]);
      feedback(fb, true, `✔ <b>${t[2]}</b>. ${t[3]}`); next.hidden = false;
      next.textContent = i === tasks.length - 1 ? 'Se resultatet' : tasks[i + 1].p !== p ? 'Till nästa gudshus' : 'Nästa';
    } else {
      missed = true; sk('hint'); const other = p.tasks.find((x) => x[0] === id);
      $('visit-scene').querySelectorAll('.hot.nope').forEach((n) => { n.classList.remove('nope'); n.querySelector('.mark')?.remove(); });
      if (!g.classList.contains('found')) { g.classList.add('nope'); mark(g, false); }
      feedback(fb, false, `✘ Det där är ${other ? `<b>${other[2].charAt(0).toLowerCase() + other[2].slice(1)}</b>` : 'något annat'}. Leta efter ${t[1]}.`);
    }
  }
  const show = () => {
    const { p, t } = tasks[i]; if (shown !== p) { draw(p); shown = p; }
    $('visit-scene').querySelectorAll('.hot.nope').forEach((n) => { n.classList.remove('nope'); n.querySelector('.mark')?.remove(); });
    missed = false; ready = true; next.hidden = true; fb.textContent = ''; fb.className = 'feedback';
    $('visit-count').textContent = `${i + 1}/${tasks.length}`; $('visit-q').innerHTML = `Tryck på <b>${t[1]}</b>.`;
  };
  onTap(next, () => {
    i++; if (i < tasks.length) { show(); return; }
    next.hidden = true; $('visit-q').textContent = ''; $('visit-count').textContent = ''; $('visit-scene').hidden = true; $('visit-manners').textContent = '';
    $('visit-place').textContent = 'Besöket'; fb.className = 'feedback';
    finish('visit', got, tasks.length, fb, `rätt på första försöket i ${places.map((p) => p.name.toLowerCase()).join(' och ')}. ${got === tasks.length ? 'Full pott!' : 'Spela igen för andra gudshus.'}`);
  });
  show();
}

// ---------- Station 5 ----------
function startBranches() {
  const all = pick(BRANCHES, 8); const boards = [all.slice(0, 4), all.slice(4)];
  let b = 0; let got = 0; let total = 0; let sel = null; const missed = new Set();
  const fb = $('branches-fb'); const next = $('branches-next'); const names = $('branches-names'); const descs = $('branches-descs');
  $('branches-names').parentElement.hidden = false;
  const board = () => {
    const set = boards[b]; sel = null; let left = set.length; next.hidden = true; fb.textContent = ''; fb.className = 'feedback';
    $('branches-count').textContent = `${b * 4 + 1}–${b * 4 + 4}/8`;
    names.innerHTML = ''; descs.innerHTML = '';
    for (const br of set) {
      const n = document.createElement('button'); n.type = 'button'; n.setAttribute('aria-pressed', 'false');
      n.innerHTML = `<b>${br[0]}</b><small>inom ${br[1]}</small>`; n.dataset.k = br[0];
      n.onclick = () => { if (n.classList.contains('ok')) return; names.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', 'false')); n.setAttribute('aria-pressed', 'true'); sel = br; };
      names.append(n);
    }
    for (const br of shuffle(set)) {
      const d = document.createElement('button'); d.type = 'button'; d.textContent = br[2]; d.dataset.k = br[0];
      d.onclick = () => {
        if (d.classList.contains('ok')) return;
        if (!sel) { feedback(fb, false, 'Välj först en riktning till vänster – sedan beskrivningen.'); return; }
        const n = names.querySelector(`[data-k="${CSS.escape(sel[0])}"]`);
        if (sel === br) {
          total++; if (!missed.has(br[0])) got++;
          n.classList.add('ok'); d.classList.add('ok'); n.setAttribute('aria-pressed', 'false'); n.querySelector('b').textContent = '✔ ' + br[0]; d.textContent = '✔ ' + br[2];
          feedback(fb, true, `✔ <b>${br[0]}</b>: ${br[2]} ${br[3]}`); sel = null; left--;
          if (!left) { next.hidden = false; next.textContent = b === 0 ? 'Nästa omgång' : 'Se resultatet'; }
        } else {
          missed.add(sel[0]); sk('hint'); d.classList.add('no'); setTimeout(() => d.classList.remove('no'), 700);
          feedback(fb, false, `✘ Den beskrivningen passar <b>${br[0]}</b> (inom ${br[1]}). Om <b>${sel[0]}</b> gäller: ${sel[2].charAt(0).toLowerCase() + sel[2].slice(1)}`);
        }
      };
      descs.append(d);
    }
  };
  onTap(next, () => {
    if (b === 0) { b = 1; board(); return; }
    next.hidden = true; names.innerHTML = ''; descs.innerHTML = ''; $('branches-count').textContent = ''; fb.className = 'feedback';
    finish('branches', got, 8, fb, verdict(got, 8));
  });
  board();
}

// ---------- The final quiz: like core's, but an explanation also after a wrong answer ----------
function startQuiz() {
  const n = 8; const qs = pick(BANK, n); let i = 0; let got = 0;
  const show = () => {
    const [q, r, w1, w2, w3, why] = qs[i];
    $('q-count').textContent = `${i + 1}/${n}`; $('q-text').textContent = q; $('q-fb').textContent = ''; $('q-next').hidden = true;
    choices($('q-choices'), [r, w1, w2, w3].map(esc), (first) => {
      if (first) got++; feedback($('q-fb'), true, `✔ Rätt! ${why}`);
      $('q-next').hidden = false; $('q-next').textContent = i < n - 1 ? 'Nästa fråga' : 'Se resultatet';
    }, () => feedback($('q-fb'), false, `✘ Inte riktigt. Rätt svar är <b>${esc(r)}</b> – tryck på det. ${why}`));
  };
  onTap($('q-next'), () => {
    if (i < n - 1) { i++; show(); return; }
    $('q-count').textContent = ''; $('q-text').textContent = ''; $('q-choices').innerHTML = ''; $('q-next').hidden = true; $('q-fb').textContent = ''; $('q-fb').className = 'feedback';
    finish('quiz', got, n, $('q-choices'), verdict(got, n));
  });
  show();
}
