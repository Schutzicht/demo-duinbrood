// De zes partnercampings van Duinbrood in Dishoek.
// Namen zijn voor de demo, plausibel voor de Zeeuwse duinkust.

export interface Camping {
  id: string;
  name: string;
  type: string;
  blurb: string;
  pitches: number;
  dropPoint: string;
  // Positie op de gestileerde kustkaart (percentage)
  x: number;
  y: number;
}

export const campings: Camping[] = [
  {
    id: 'duinhoeve',
    name: 'Strandcamping Duinhoeve',
    type: 'Strandcamping',
    blurb: 'Direct achter de zeereep, op loopafstand van het strand van Dishoek.',
    pitches: 140,
    dropPoint: 'Broodpunt bij de receptie',
    x: 20,
    y: 40,
  },
  {
    id: 'zeeduin',
    name: 'Camping Zeeduin',
    type: 'Natuurcamping',
    blurb: 'Ruime kampeerplaatsen verscholen tussen de duinen. Rust en ruimte.',
    pitches: 95,
    dropPoint: 'Gekoelde bezorgkast bij het sanitairgebouw',
    x: 37,
    y: 27,
  },
  {
    id: 'zandloper',
    name: 'Camping de Zandloper',
    type: 'Familiecamping',
    blurb: 'Gezellige familiecamping met speelweide en eigen duinovergang.',
    pitches: 110,
    dropPoint: 'Broodpunt bij de receptie',
    x: 53,
    y: 45,
  },
  {
    id: 'vlamingduin',
    name: "Camping 't Vlamingduin",
    type: 'Boerderijcamping',
    blurb: 'Kleinschalig kamperen bij de boer, aan de rand van de polder.',
    pitches: 60,
    dropPoint: 'Mandje bij de boerderijwinkel',
    x: 68,
    y: 33,
  },
  {
    id: 'branding',
    name: 'Camping de Branding',
    type: 'Strandcamping',
    blurb: 'Levendige camping met een strandtent op tweehonderd meter.',
    pitches: 160,
    dropPoint: 'Broodpunt bij de centrale ingang',
    x: 31,
    y: 60,
  },
  {
    id: 'zonnehoek',
    name: 'Camping Zonnehoek',
    type: 'Familiecamping',
    blurb: 'Zonnige plekken met zicht op de duinen, ideaal voor gezinnen.',
    pitches: 85,
    dropPoint: 'Gekoelde bezorgkast bij blok B',
    x: 49,
    y: 64,
  },
];

export const totalPitches = campings.reduce((sum, c) => sum + c.pitches, 0);

export function findCamping(id: string): Camping | undefined {
  return campings.find((c) => c.id === id);
}
