export const languages = { hr: 'Hrvatski', en: 'English', de: 'Deutsch' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'hr';

/**
 * Wood types and facts come from the Facebook posts (fbcontent/…/posts.json).
 * Thicknesses = the ones mentioned in posts for that wood. Image keys map to src/assets/fb/<key>.jpg.
 */
export type WoodKey =
  | 'olive' | 'olive-root' | 'black-oak' | 'special-oak' | 'walnut' | 'mulberry'
  | 'pistachio' | 'almond' | 'elm' | 'cedar' | 'cypress';
export const woodThickness: Record<WoodKey, string> = {
  olive: '3 · 5,5 · 8 cm',
  'olive-root': '3 · 5,5 cm',
  'black-oak': '3 · 5,5 · 6,5 · 8 cm',
  'special-oak': '4,8 · 5,5 · 6 · 7 cm',
  walnut: '3 · 5,5 · 6 cm',
  mulberry: '3 · 5,5 cm',
  pistachio: '3 cm',
  almond: '3 · 4,8 · 5,5 · 6 · 8 cm',
  elm: '3 · 5,5 cm',
  cedar: '6 · 7 · 8 · 10 cm',
  cypress: '5,5 cm',
};
export type TechKey = 'oak' | 'ash' | 'maple' | 'tavalon';
export type WorkKey = 'fair-table' | 'resin-table' | 'restaurant-tables' | 'oak-stairs' | 'cutting-boards' | 'olive-wall-art';

const hr = {
  meta: {
    title: 'Maslinovo drvo i tehničko drvo — Drvo tehnika Stolar Koko, Rovinj',
    description:
      'Ploče maslinovog i drugog plemenitog drva, stolarsko drvo — hrast, jasen, javor, tavalon — te izrada škala i gazišta. Rovinj, Istra. Pošaljite upit na WhatsApp.',
  },
  nav: { woods: 'Drvo', technical: 'Tehničko drvo', stairs: 'Škale i gazišta', story: 'Hrast iz mora', work: 'Od našeg drva', how: 'Kako naručiti', contact: 'Kontakt' },
  hero: {
    eyebrow: 'Drvo tehnika · Rovinj, Istra',
    title: 'Maslinovo drvo koje ima što za pokazati.',
    lead: 'Pilimo stare masline, njihovo korijenje i druge plemenite vrste — crni hrast, orah, murvu, bajam, pistaciju. Svaki tjedan nova serija ploča, u debljinama od 3 do 10 cm. Svaka je jedinstvena.',
    ctaPrimary: 'Pitajte što je dostupno',
    ctaSecondary: 'Pogledajte vrste drva',
    note: 'Pošaljite poruku na WhatsApp — javljamo debljine, dimenzije i cijenu.',
    imageAlt: 'Otvorena ploča maslinovog drva s izraženom šarom, tek ispiljena u Rovinju',
  },
  proof: [
    { big: 'Best Impression', small: 'stol od našeg maslinovog drva — Design District Croatia 2026' },
    { big: '11+ vrsta', small: 'maslina, korijen masline, hrast, orah, murva, cedar…' },
    { big: '3–10 cm', small: 'debljine ploča, rezanje po dogovoru' },
    { big: 'HR · DE', small: 'drvo redovito šaljemo i u Njemačku' },
  ],
  woods: {
    title: 'Što trenutno pilimo',
    lead: 'Na Facebooku svaki tjedan objavljujemo novu seriju. Ovo su vrste koje redovito imamo — za aktualno stanje samo pitajte.',
    thickness: 'Debljine',
    ask: 'Pitaj za ovo drvo',
    otherTitle: 'Tražite nešto drugo?',
    otherText: 'Pilili smo i trešnju, korijen trešnje, furnir i stare panjeve. Recite što vam treba — možda baš to imamo.',
    items: {
      olive: { name: 'Maslina', text: 'Stara stabla, guste šare i tamne žile. Ploče za stolove, daske i umjetnine.' },
      'olive-root': { name: 'Korijen masline', text: 'Najdivlja šara koju drvo može imati. Komadi koje redovito šaljemo i u Njemačku.' },
      'black-oak': { name: 'Crni hrast', text: 'Tamni, gotovo crni hrast. Ploče i okrugli kolutovi, suho drvo.' },
      'special-oak': { name: 'Specijalni hrast', text: 'Hrast s posebnom strukturom — za stolove i stoliće s karakterom.' },
      walnut: { name: 'Orah', text: 'Topla smeđa boja i mirna šara. Klasik za namještaj.' },
      mulberry: { name: 'Murva (dud)', text: 'Zlatno-žuta boja. Drvo sušeno 20 godina — suho kao kost.' },
      pistachio: { name: 'Pistacija', text: 'Rijetko drvo s prugama od zelene do tamnosmeđe.' },
      almond: { name: 'Bajam (mendula)', text: 'Crvenkasta boja i prekrasni prstenovi. Odlično za sitne predmete.' },
      elm: { name: 'Primorski brijest', text: 'Svijetla bjelika i tamna srž — ploče s prirodnim rubom.' },
      cedar: { name: 'Cedar', text: 'Mirisno, mekše drvo velikih dimenzija. Dobro za tokarenje.' },
      cypress: { name: 'Stari čempres', text: 'Dugačke ploče — do 5 m — s toplim, mirisnim drvom.' },
    } as Record<WoodKey, { name: string; text: string }>,
  },
  technical: {
    title: 'Tehničko drvo za stolare',
    lead: 'Stolarsko drvo za namještaj, škale i radove po mjeri. Recite nam vrstu, debljinu i količinu — javljamo što imamo i po kojoj cijeni.',
    items: {
      oak: { name: 'Hrast', text: 'Tvrd i izdržljiv. Za škale, stolove i masivni namještaj.' },
      ash: { name: 'Jasen', text: 'Svijetao, žilav i elastičan, s izraženom teksturom.' },
      maple: { name: 'Javor', text: 'Vrlo svijetao i gust, mirne teksture. Za čiste, moderne komade.' },
      tavalon: { name: 'Tavalon (fosne)', text: 'Debele piljene daske koje sami krojite prema svom projektu.' },
    } as Record<TechKey, { name: string; text: string }>,
  },
  stairs: {
    title: 'Izrada škala i gazišta',
    text: 'Trebate nove škale ili samo drvena gazišta za postojeću konstrukciju? Izrađujemo ih od masivnog drva, s brušenjem, lakiranjem i montažom.',
    note: 'Pošaljite fotografiju prostora, broj gazišta i okvirne mjere.',
    cta: 'Pošaljite upit za škale',
    whatsapp: 'Pozdrav! Zanima me izrada škala / gazišta. Šaljem fotografiju i mjere:',
    altStairs: 'Hrastova gazišta na crnoj metalnoj konstrukciji',
    altTreads: 'Hrastova gazišta prije brušenja i lakiranja',
  },
  story: {
    eyebrow: 'Posebna priča',
    title: 'Hrast iz mora, star oko 3000 godina',
    text: [
      'Prilikom iskopa sjeverne luke u Rovinju, tri metra duboko u mulju, pronađen je hrast koji je ondje ležao tisućama godina.',
      'Mi smo ga ispilili. Drvo je potamnjelo i otvrdnulo kao kamen — od njega su nastali i ovakvi unikatni predmeti, poput ove pepeljare.',
    ],
    alt1: 'Ploče prastarog hrasta pronađenog u mulju sjeverne luke u Rovinju',
    alt2: 'Pepeljara izrađena od hrasta iz mora',
  },
  work: {
    title: 'Što majstori rade od našeg drva',
    lead: 'Stolari i umjetnici iz Istre i cijele Hrvatske dolaze po naše ploče. Mi izrađujemo i škale i gazišta.',
    items: {
      'fair-table': 'Stol od maslinovog drva — priznanje Best Impression, Design District Croatia 2026',
      'resin-table': 'Stolić od našeg specijalnog hrasta',
      'restaurant-tables': 'Hrastovi stolovi za restoran — majstor iz Rovinja',
      'oak-stairs': 'Hrastove škale — naša izrada',
      'cutting-boards': 'Daske za posluživanje',
      'olive-wall-art': 'Slika s maslinovim drvom i mahovinom',
    } as Record<WorkKey, string>,
  },
  how: {
    title: 'Kako do vašeg komada drva',
    steps: [
      { title: 'Javite se', text: 'Na WhatsApp ili Messenger: koje drvo, koja debljina i za što vam treba. Fotografija ili skica pomaže.' },
      { title: 'Pošaljemo fotografije', text: 'Pokažemo vam konkretne ploče koje imamo, s dimenzijama i cijenom.' },
      { title: 'Preuzmite ili dostavimo', text: 'Preuzimanje kod nas u Rovinju. Šaljemo i dalje — redovito i u Njemačku.' },
    ],
    cta: 'Pošaljite upit na WhatsApp',
  },
  contact: {
    title: 'Dođite vidjeti drvo uživo',
    lead: 'Najbrže je poslati poruku na WhatsApp. Ako ste u Istri — dođite k nama i odaberite svoju ploču.',
    whatsapp: 'WhatsApp poruka',
    facebook: 'Nove serije na Facebooku',
    call: 'Telefon / WhatsApp',
    email: 'E-mail',
    location: 'Drvo tehnika',
    map: 'Otvori u Google Kartama',
  },
  whatsappMessage: 'Pozdrav! Zanima me drvo iz vaše ponude. Tražim:',
  whatsappWood: (wood: string) => `Pozdrav! Zanima me ${wood.toLowerCase()}. Koje debljine i dimenzije imate?`,
  footer: { rights: 'Sva prava pridržana.' },
  langLabel: 'Jezik',
};

type Dict = typeof hr;

const en: Dict = {
  meta: {
    title: 'Olive wood & joinery timber — Drvo tehnika Stolar Koko, Rovinj',
    description:
      'Slabs of olive wood and other fine hardwoods, joinery timber — oak, ash, maple, thick planks — plus custom stairs and treads. Rovinj, Istria. Ask on WhatsApp.',
  },
  nav: { woods: 'Wood', technical: 'Joinery timber', stairs: 'Stairs & treads', story: 'Oak from the sea', work: 'Made from our wood', how: 'How to order', contact: 'Contact' },
  hero: {
    eyebrow: 'Drvo tehnika · Rovinj, Istria',
    title: 'Olive wood with something to show.',
    lead: 'We saw old olive trees, their roots and other fine hardwoods — black oak, walnut, mulberry, almond, pistachio. A new batch of slabs every week, 3 to 10 cm thick. No two alike.',
    ctaPrimary: 'Ask what’s available',
    ctaSecondary: 'See the wood types',
    note: 'Message us on WhatsApp — we’ll send thicknesses, sizes and price.',
    imageAlt: 'Open olive wood slab with striking figure, freshly sawn in Rovinj',
  },
  proof: [
    { big: 'Best Impression', small: 'table made from our olive wood — Design District Croatia 2026' },
    { big: '11+ species', small: 'olive, olive root, oak, walnut, mulberry, cedar…' },
    { big: '3–10 cm', small: 'slab thicknesses, custom cuts on request' },
    { big: 'HR · DE', small: 'we regularly ship to Germany' },
  ],
  woods: {
    title: 'What we’re sawing',
    lead: 'We post a new batch on Facebook every week. These are the woods we regularly have — just ask for current stock.',
    thickness: 'Thickness',
    ask: 'Ask about this wood',
    otherTitle: 'Looking for something else?',
    otherText: 'We’ve also sawn cherry, cherry root, veneer and old stumps. Tell us what you need — we may have just that.',
    items: {
      olive: { name: 'Olive', text: 'Old trees, dense figure and dark veins. Slabs for tables, boards and art pieces.' },
      'olive-root': { name: 'Olive root', text: 'The wildest figure wood can have. Pieces we regularly ship to Germany.' },
      'black-oak': { name: 'Black oak', text: 'Dark, almost black oak. Slabs and round cookies, dry wood.' },
      'special-oak': { name: 'Special oak', text: 'Oak with an unusual structure — for tables with character.' },
      walnut: { name: 'Walnut', text: 'Warm brown tone and calm grain. A furniture classic.' },
      mulberry: { name: 'Mulberry', text: 'Golden yellow colour. Air-dried for 20 years — bone dry.' },
      pistachio: { name: 'Pistachio', text: 'A rare wood with stripes from green to dark brown.' },
      almond: { name: 'Almond', text: 'Reddish tone and beautiful rings. Great for small objects.' },
      elm: { name: 'Coastal elm', text: 'Light sapwood, dark heartwood — live-edge slabs.' },
      cedar: { name: 'Cedar', text: 'Fragrant, softer wood in large sizes. Good for turning.' },
      cypress: { name: 'Old cypress', text: 'Long slabs — up to 5 m — of warm, fragrant wood.' },
    },
  },
  technical: {
    title: 'Joinery timber for woodworkers',
    lead: 'Timber for furniture, stairs and custom work. Tell us the species, thickness and quantity — we’ll reply with what we have and the price.',
    items: {
      oak: { name: 'Oak', text: 'Hard and durable. For stairs, tables and solid furniture.' },
      ash: { name: 'Ash', text: 'Light, tough and flexible, with a pronounced grain.' },
      maple: { name: 'Maple', text: 'Very light and dense, with a calm grain. For clean, modern pieces.' },
      tavalon: { name: 'Thick planks (tavalon)', text: 'Thick sawn boards you can cut to suit your own project.' },
    },
  },
  stairs: {
    title: 'Custom stairs and treads',
    text: 'Need a new staircase, or just wooden treads for an existing frame? We make them from solid wood, including sanding, varnishing and installation.',
    note: 'Send a photo of the space, the number of treads and rough measurements.',
    cta: 'Ask about stairs',
    whatsapp: 'Hello! I’m interested in custom stairs / treads. Here are a photo and measurements:',
    altStairs: 'Oak treads on a black metal frame',
    altTreads: 'Oak treads before sanding and varnishing',
  },
  story: {
    eyebrow: 'A special story',
    title: 'Oak from the sea, about 3,000 years old',
    text: [
      'During the excavation of Rovinj’s north harbour, three metres deep in the mud, workers found an oak that had lain there for thousands of years.',
      'We sawed it. The wood has turned dark and stone-hard — and became one-of-a-kind pieces like this ashtray.',
    ],
    alt1: 'Slabs of ancient oak found in the mud of Rovinj’s north harbour',
    alt2: 'Ashtray made from the oak found in the sea',
  },
  work: {
    title: 'What makers create from our wood',
    lead: 'Woodworkers and artists from Istria and all over Croatia come for our slabs. We also make stairs and treads ourselves.',
    items: {
      'fair-table': 'Olive wood table — Best Impression award, Design District Croatia 2026',
      'resin-table': 'Side table from our special oak',
      'restaurant-tables': 'Oak restaurant tables — by a Rovinj craftsman',
      'oak-stairs': 'Oak staircase — our own work',
      'cutting-boards': 'Serving boards',
      'olive-wall-art': 'Wall art with olive wood and moss',
    },
  },
  how: {
    title: 'How to get your piece of wood',
    steps: [
      { title: 'Get in touch', text: 'Via WhatsApp or Messenger: which wood, what thickness and what it’s for. A photo or sketch helps.' },
      { title: 'We send photos', text: 'We show you the actual slabs we have, with sizes and price.' },
      { title: 'Pick up or delivery', text: 'Pick up from us in Rovinj. We also ship further — regularly to Germany.' },
    ],
    cta: 'Ask on WhatsApp',
  },
  contact: {
    title: 'Come and see the wood in person',
    lead: 'The fastest way is a WhatsApp message. If you’re in Istria, visit us and choose your own slab.',
    whatsapp: 'WhatsApp message',
    facebook: 'New batches on Facebook',
    call: 'Phone / WhatsApp',
    email: 'Email',
    location: 'Drvo tehnika',
    map: 'Open in Google Maps',
  },
  whatsappMessage: 'Hello! I’m interested in your wood. I’m looking for:',
  whatsappWood: (wood: string) => `Hello! I’m interested in ${wood.toLowerCase()}. What thicknesses and sizes do you have?`,
  footer: { rights: 'All rights reserved.' },
  langLabel: 'Language',
};

const de: Dict = {
  meta: {
    title: 'Olivenholz & Tischlerholz — Drvo tehnika Stolar Koko, Rovinj',
    description:
      'Bohlen aus Olivenholz und weiteren Edelhölzern, Tischlerholz — Eiche, Esche, Ahorn, starke Bohlen — sowie Treppen und Stufen nach Maß. Rovinj, Istrien. Anfrage per WhatsApp.',
  },
  nav: { woods: 'Holz', technical: 'Tischlerholz', stairs: 'Treppen & Stufen', story: 'Eiche aus dem Meer', work: 'Aus unserem Holz', how: 'Bestellen', contact: 'Kontakt' },
  hero: {
    eyebrow: 'Drvo tehnika · Rovinj, Istrien',
    title: 'Olivenholz, das etwas zu zeigen hat.',
    lead: 'Wir sägen alte Olivenbäume, ihre Wurzeln und weitere Edelhölzer — Schwarzeiche, Nuss, Maulbeere, Mandel, Pistazie. Jede Woche eine neue Serie, 3 bis 10 cm stark. Jedes Stück ein Unikat.',
    ctaPrimary: 'Fragen, was verfügbar ist',
    ctaSecondary: 'Holzarten ansehen',
    note: 'Schreiben Sie uns per WhatsApp — wir nennen Stärken, Maße und Preis.',
    imageAlt: 'Aufgeschnittene Olivenholz-Bohle mit ausdrucksstarker Maserung, frisch gesägt in Rovinj',
  },
  proof: [
    { big: 'Best Impression', small: 'Tisch aus unserem Olivenholz — Design District Croatia 2026' },
    { big: '11+ Holzarten', small: 'Olive, Olivenwurzel, Eiche, Nuss, Maulbeere, Zeder…' },
    { big: '3–10 cm', small: 'Bohlenstärken, Zuschnitt nach Absprache' },
    { big: 'HR · DE', small: 'regelmäßige Lieferungen nach Deutschland' },
  ],
  woods: {
    title: 'Was wir gerade sägen',
    lead: 'Jede Woche zeigen wir auf Facebook eine neue Serie. Diese Hölzer haben wir regelmäßig — fragen Sie einfach nach dem aktuellen Bestand.',
    thickness: 'Stärken',
    ask: 'Nach diesem Holz fragen',
    otherTitle: 'Suchen Sie etwas anderes?',
    otherText: 'Wir haben auch Kirsche, Kirschwurzel, Furnier und alte Baumstümpfe gesägt. Sagen Sie uns, was Sie brauchen — vielleicht haben wir genau das.',
    items: {
      olive: { name: 'Olivenholz', text: 'Alte Bäume, dichte Maserung, dunkle Adern. Bohlen für Tische, Bretter und Kunst.' },
      'olive-root': { name: 'Olivenwurzel', text: 'Die wildeste Maserung, die Holz haben kann. Stücke, die regelmäßig nach Deutschland gehen.' },
      'black-oak': { name: 'Schwarzeiche', text: 'Dunkle, fast schwarze Eiche. Bohlen und runde Scheiben, trocken.' },
      'special-oak': { name: 'Spezial-Eiche', text: 'Eiche mit besonderer Struktur — für Tische mit Charakter.' },
      walnut: { name: 'Nussbaum', text: 'Warmes Braun und ruhige Maserung. Ein Möbelklassiker.' },
      mulberry: { name: 'Maulbeere', text: 'Goldgelbe Farbe. 20 Jahre getrocknet — knochentrocken.' },
      pistachio: { name: 'Pistazie', text: 'Seltenes Holz mit Streifen von grün bis dunkelbraun.' },
      almond: { name: 'Mandelholz', text: 'Rötlicher Ton und schöne Jahresringe. Ideal für Kleinteile.' },
      elm: { name: 'Feldulme', text: 'Heller Splint, dunkler Kern — Bohlen mit Naturkante.' },
      cedar: { name: 'Zeder', text: 'Duftendes, weicheres Holz in großen Maßen. Gut zum Drechseln.' },
      cypress: { name: 'Alte Zypresse', text: 'Lange Bohlen — bis 5 m — aus warmem, duftendem Holz.' },
    },
  },
  technical: {
    title: 'Tischlerholz für Ihre Werkstatt',
    lead: 'Holz für Möbel, Treppen und Maßarbeiten. Nennen Sie uns Holzart, Stärke und Menge — wir melden uns mit Bestand und Preis.',
    items: {
      oak: { name: 'Eiche', text: 'Hart und langlebig. Für Treppen, Tische und Massivholzmöbel.' },
      ash: { name: 'Esche', text: 'Hell, zäh und elastisch, mit markanter Maserung.' },
      maple: { name: 'Ahorn', text: 'Sehr hell und dicht, mit ruhiger Maserung. Für klare, moderne Stücke.' },
      tavalon: { name: 'Bohlen (Tavalon)', text: 'Starke gesägte Bretter, die Sie für Ihr Projekt selbst zuschneiden.' },
    },
  },
  stairs: {
    title: 'Treppen und Stufen nach Maß',
    text: 'Brauchen Sie eine neue Treppe oder nur Holzstufen für eine vorhandene Konstruktion? Wir fertigen sie aus Massivholz, inklusive Schleifen, Lackieren und Montage.',
    note: 'Schicken Sie ein Foto des Raums, die Anzahl der Stufen und ungefähre Maße.',
    cta: 'Treppe anfragen',
    whatsapp: 'Hallo! Ich interessiere mich für Treppen / Stufen nach Maß. Hier sind Foto und Maße:',
    altStairs: 'Eichenstufen auf schwarzer Metallkonstruktion',
    altTreads: 'Eichenstufen vor dem Schleifen und Lackieren',
  },
  story: {
    eyebrow: 'Eine besondere Geschichte',
    title: 'Eiche aus dem Meer, rund 3000 Jahre alt',
    text: [
      'Bei den Ausgrabungen im Nordhafen von Rovinj wurde in drei Metern Tiefe im Schlamm eine Eiche gefunden, die dort Jahrtausende gelegen hatte.',
      'Wir haben sie gesägt. Das Holz ist dunkel und steinhart geworden — daraus entstehen Unikate wie dieser Aschenbecher.',
    ],
    alt1: 'Bohlen der uralten Eiche aus dem Schlamm des Nordhafens von Rovinj',
    alt2: 'Aschenbecher aus der Eiche aus dem Meer',
  },
  work: {
    title: 'Was Meister aus unserem Holz machen',
    lead: 'Tischler und Künstler aus Istrien und ganz Kroatien holen sich unsere Bohlen. Treppen und Stufen fertigen wir auch selbst.',
    items: {
      'fair-table': 'Olivenholz-Tisch — Auszeichnung Best Impression, Design District Croatia 2026',
      'resin-table': 'Beistelltisch aus unserer Spezial-Eiche',
      'restaurant-tables': 'Eichentische für ein Restaurant — von einem Meister aus Rovinj',
      'oak-stairs': 'Eichentreppe — unsere eigene Arbeit',
      'cutting-boards': 'Servierbretter',
      'olive-wall-art': 'Wandbild mit Olivenholz und Moos',
    },
  },
  how: {
    title: 'So kommen Sie zu Ihrem Stück Holz',
    steps: [
      { title: 'Melden Sie sich', text: 'Per WhatsApp oder Messenger: welches Holz, welche Stärke und wofür. Ein Foto oder eine Skizze hilft.' },
      { title: 'Wir schicken Fotos', text: 'Wir zeigen Ihnen die konkreten Bohlen mit Maßen und Preis.' },
      { title: 'Abholung oder Versand', text: 'Abholung bei uns in Rovinj. Wir liefern auch weiter — regelmäßig nach Deutschland.' },
    ],
    cta: 'Per WhatsApp anfragen',
  },
  contact: {
    title: 'Kommen Sie vorbei und sehen Sie das Holz',
    lead: 'Am schnellsten geht es per WhatsApp. Wenn Sie in Istrien sind — besuchen Sie uns und suchen Sie Ihre Bohle selbst aus.',
    whatsapp: 'WhatsApp-Nachricht',
    facebook: 'Neue Serien auf Facebook',
    call: 'Telefon / WhatsApp',
    email: 'E-Mail',
    location: 'Drvo tehnika',
    map: 'In Google Maps öffnen',
  },
  whatsappMessage: 'Hallo! Ich interessiere mich für Ihr Holz. Ich suche:',
  whatsappWood: (wood: string) => `Hallo! Ich interessiere mich für ${wood}. Welche Stärken und Maße haben Sie?`,
  footer: { rights: 'Alle Rechte vorbehalten.' },
  langLabel: 'Sprache',
};

export const ui: Record<Lang, Dict> = { hr, en, de };
