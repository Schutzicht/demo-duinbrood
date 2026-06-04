// Centrale merk- en bedrijfsgegevens voor Duinbrood.
// Demo door Agensea, in samenwerking met Bakkerij Bliek.

export const site = {
  name: 'Duinbrood',
  tagline: 'Vers van Bliek, warm aan je tent.',
  payoff: 'Versbrood-bezorging voor de campings van Dishoek',
  domain: 'duinbrood.nl',
  email: 'hallo@duinbrood.nl',
  phone: '+31 6 18 24 09 11',
  phoneHref: '+31618240911',
  whatsapp: '31618240911',
  region: 'Dishoek, Zeeland',
} as const;

export const delivery = {
  // Bestel voor dit uur (24u) voor levering de volgende ochtend
  cutoffHour: 13,
  cutoffLabel: '13:00',
  windowStart: '08:00',
  windowEnd: '09:00',
  windowLabel: 'tussen 08:00 en 09:00',
  freeFrom: 15, // gratis bezorgd vanaf dit bedrag in euro
  fee: 1.95, // bezorgkosten onder het drempelbedrag
} as const;

export const nav = [
  { href: '/assortiment', label: 'Assortiment', key: 'assortiment' },
  { href: '/hoe-het-werkt', label: 'Hoe het werkt', key: 'hoe' },
  { href: '/campings', label: 'Campings', key: 'campings' },
  { href: '/bakkerij-bliek', label: 'Bakkerij Bliek', key: 'bliek' },
] as const;

export type NavItem = (typeof nav)[number];
