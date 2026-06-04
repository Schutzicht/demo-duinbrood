// Het volledige assortiment van Bakkerij Bliek, zoals bezorgd door Duinbrood.
// Prijzen en omschrijvingen zijn richtinggevend voor de demo.

export type CategoryKey =
  | 'brood'
  | 'bollen'
  | 'bolus'
  | 'zoet'
  | 'hartig'
  | 'ontbijt';

export interface Category {
  key: CategoryKey;
  label: string;
  short: string;
  blurb: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryKey;
  price: number;
  unit: string;
  desc: string;
  badge?: 'Zeeuws' | 'Favoriet' | 'Ambachtelijk' | 'Vers';
  featured?: boolean;
}

export const categories: Category[] = [
  {
    key: 'brood',
    label: 'Brood',
    short: 'Brood',
    blurb: 'Elke ochtend versgebakken, heel of gesneden naar wens.',
    image: '/img/cat-brood.jpg',
  },
  {
    key: 'bollen',
    label: 'Broodjes & bollen',
    short: 'Bollen',
    blurb: 'Knapperige broodjes voor bij het ontbijt en de lunch.',
    image: '/img/cat-bollen.jpg',
  },
  {
    key: 'bolus',
    label: 'Zeeuwse specialiteiten',
    short: 'Zeeuws',
    blurb: 'De echte Zeeuwse bolus, het paradepaardje van Bliek.',
    image: '/img/cat-bolus.jpg',
  },
  {
    key: 'zoet',
    label: 'Zoet & gebak',
    short: 'Zoet',
    blurb: 'Roomboterbladerdeeg en zoete verwennerij uit de oven.',
    image: '/img/cat-zoet.jpg',
  },
  {
    key: 'hartig',
    label: 'Hartig & borrel',
    short: 'Hartig',
    blurb: 'Goudbruin gebakken hartigs voor onderweg.',
    image: '/img/cat-hartig.jpg',
  },
  {
    key: 'ontbijt',
    label: 'Bij het ontbijt',
    short: 'Ontbijt',
    blurb: 'Boter, jam, eieren en sap, zo is de tafel compleet.',
    image: '/img/cat-ontbijt.jpg',
  },
];

export const products: Product[] = [
  // --- Brood ------------------------------------------------
  { id: 'desembrood', name: 'Desembrood', category: 'brood', price: 4.25, unit: 'heel', desc: 'Op natuurlijk desem, 24 uur rijstijd, knapperige korst en een open kruim.', badge: 'Ambachtelijk', featured: true },
  { id: 'volkorenbrood', name: 'Volkorenbrood', category: 'brood', price: 3.10, unit: 'heel of gesneden', desc: 'Stevig volkoren met een volle, nootachtige smaak. Vol vezels en lang vers.' },
  { id: 'bruinbrood', name: 'Bruinbrood', category: 'brood', price: 2.95, unit: 'heel of gesneden', desc: 'Luchtig bruinbrood, elke ochtend voor je vers uit de oven.' },
  { id: 'witbrood', name: 'Wit busbrood', category: 'brood', price: 2.85, unit: 'heel of gesneden', desc: 'Zacht en luchtig wit brood, favoriet aan de ontbijttafel.' },
  { id: 'meergranenbrood', name: 'Meergranenbrood', category: 'brood', price: 3.40, unit: 'heel of gesneden', desc: 'Acht granen en zaden, met pit en een stevige bite.' },
  { id: 'speltbrood', name: 'Speltbrood', category: 'brood', price: 4.10, unit: 'heel', desc: 'Volle speltsmaak, goed verteerbaar en heerlijk hartig.' },
  { id: 'waldkornbrood', name: 'Waldkornbrood', category: 'brood', price: 3.60, unit: 'heel', desc: 'Donker en aromatisch, met geroosterde granen en zaden.' },
  { id: 'maisbrood', name: 'Maïsbrood', category: 'brood', price: 3.20, unit: 'heel', desc: 'Zacht geel kruim met een licht zoete maïssmaak.' },

  // --- Broodjes & bollen -----------------------------------
  { id: 'krentenbollen', name: 'Krentenbollen', category: 'bollen', price: 2.70, unit: '4 stuks', desc: 'Boordevol krenten en rozijnen, zacht en zoet.', badge: 'Favoriet', featured: true },
  { id: 'puntjes-wit', name: 'Witte puntjes', category: 'bollen', price: 1.95, unit: '4 stuks', desc: 'Knapperige puntjes, zo uit de oven op je tafel.' },
  { id: 'bollen-bruin', name: 'Bruine bollen', category: 'bollen', price: 2.05, unit: '4 stuks', desc: 'Luchtige bruine bollen voor bij de lunch.' },
  { id: 'kaiserbroodjes', name: 'Kaiserbroodjes', category: 'bollen', price: 2.30, unit: '4 stuks', desc: 'Klassieke harde broodjes met de typische ster.' },
  { id: 'mueslibollen', name: 'Mueslibollen', category: 'bollen', price: 2.85, unit: '4 stuks', desc: 'Met muesli, zaden en een vleugje honing.' },
  { id: 'waldkornbollen', name: 'Waldkornbollen', category: 'bollen', price: 2.60, unit: '4 stuks', desc: 'Donkere bollen met geroosterde granen.' },

  // --- Zeeuwse specialiteiten ------------------------------
  { id: 'bolus', name: 'Zeeuwse bolus', category: 'bolus', price: 1.30, unit: 'per stuk', desc: 'De echte Zeeuwse bolus van Bliek: kleverig, met kaneel en bruine suiker.', badge: 'Zeeuws', featured: true },
  { id: 'bolus-4', name: 'Zeeuwse bolussen', category: 'bolus', price: 4.80, unit: '4 stuks', desc: 'Vier originele Bliek-bolussen, vers gedraaid en gebakken.', badge: 'Zeeuws' },
  { id: 'krentenbolus', name: 'Krentenbolus', category: 'bolus', price: 1.60, unit: 'per stuk', desc: 'Bolus met krenten erdoor, dubbel genieten.' },
  { id: 'suikerbrood', name: 'Zeeuws suikerbrood', category: 'bolus', price: 4.30, unit: 'heel', desc: 'Zacht brood met parels van suiker, een Zeeuws ontbijtklassieker.', badge: 'Zeeuws', featured: true },

  // --- Zoet & gebak ----------------------------------------
  { id: 'croissant', name: 'Roombotercroissant', category: 'zoet', price: 1.20, unit: 'per stuk', desc: 'Bladerig en botrijk, elke ochtend versgebakken.', featured: true },
  { id: 'pain-au-chocolat', name: 'Pain au chocolat', category: 'zoet', price: 1.50, unit: 'per stuk', desc: 'Roomboterbladerdeeg met twee staven pure chocolade.' },
  { id: 'koffiebroodje', name: 'Roomboterkoffiebroodje', category: 'zoet', price: 1.70, unit: 'per stuk', desc: 'Spiraal van bladerdeeg met banketbakkersroom en glazuur.' },
  { id: 'gevulde-koek', name: 'Gevulde koek', category: 'zoet', price: 1.80, unit: 'per stuk', desc: 'Royaal gevuld met amandelspijs.' },
  { id: 'appelflap', name: 'Appelflap', category: 'zoet', price: 2.00, unit: 'per stuk', desc: 'Knapperig bladerdeeg met kaneelappel en rozijnen.', badge: 'Favoriet' },
  { id: 'appelpunt', name: 'Appelpunt', category: 'zoet', price: 2.40, unit: 'per stuk', desc: 'Stuk Hollandse appeltaart met kaneel en een krokant deksel.' },

  // --- Hartig & borrel -------------------------------------
  { id: 'saucijzenbroodje', name: 'Saucijzenbroodje', category: 'hartig', price: 2.20, unit: 'per stuk', desc: 'Bladerdeeg met gekruid rundergehakt, goudbruin gebakken.' },
  { id: 'worstenbroodje', name: 'Brabants worstenbroodje', category: 'hartig', price: 2.20, unit: 'per stuk', desc: 'Zacht broodje rondom een sappige worst.' },
  { id: 'kaasbroodje', name: 'Kaasbroodje', category: 'hartig', price: 2.20, unit: 'per stuk', desc: 'Bladerdeeg met smeltende belegen kaas.' },

  // --- Bij het ontbijt -------------------------------------
  { id: 'boerenjam', name: 'Boerenjam aardbei', category: 'ontbijt', price: 3.60, unit: 'pot 350g', desc: 'Ambachtelijke aardbeienjam, royaal met fruit.', badge: 'Zeeuws' },
  { id: 'roomboter', name: 'Roomboter', category: 'ontbijt', price: 2.10, unit: 'pakje 250g', desc: 'Romige roomboter, vers van de Zeeuwse zuivel.' },
  { id: 'jus', name: 'Verse jus d’orange', category: 'ontbijt', price: 2.95, unit: '0,5 liter', desc: 'Versgeperste sinaasappels, niets toegevoegd.', badge: 'Vers' },
  { id: 'eieren', name: 'Scharreleieren', category: 'ontbijt', price: 2.50, unit: '6 stuks', desc: 'Verse eieren van vrije-uitloopkippen.' },
  { id: 'melk', name: 'Halfvolle melk', category: 'ontbijt', price: 1.40, unit: '1 liter', desc: 'Verse melk van de boerderij om de hoek.' },
  { id: 'hagelslag', name: 'Pure hagelslag', category: 'ontbijt', price: 2.60, unit: 'pak', desc: 'Voor wie het verse brood graag zoet belegt.' },
];

// --- Helpers -----------------------------------------------
export const productMap: Record<string, Product> = Object.fromEntries(
  products.map((p) => [p.id, p]),
);

export function findProduct(id: string): Product | undefined {
  return productMap[id];
}

export function productsByCategory(key: CategoryKey): Product[] {
  return products.filter((p) => p.category === key);
}

export const featuredProducts: Product[] = products.filter((p) => p.featured);

export function euro(n: number): string {
  return '€ ' + n.toFixed(2).replace('.', ',');
}
