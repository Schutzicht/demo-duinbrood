// Bezorglogica en bestellingen voor Duinbrood.
// Bestel voor 13:00, dan de volgende ochtend tussen 08:00 en 09:00 bezorgd.

import { delivery } from '../data/site';

const ORDERS_KEY = 'duinbrood-orders-v1';
const LAST_REF_KEY = 'duinbrood-last-ref';

export interface OrderLine {
  id: string;
  name: string;
  unit: string;
  qty: number;
  price: number;
}

export interface Order {
  ref: string;
  campingId: string;
  campingName: string;
  pitch: string;
  name: string;
  email: string;
  phone: string;
  note: string;
  deliveryDate: string; // ISO yyyy-mm-dd
  lines: OrderLine[];
  subtotal: number;
  fee: number;
  total: number;
  ts: number;
}

function hasLS(): boolean {
  try {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  } catch {
    return false;
  }
}

// --- Datum-helpers -----------------------------------------
function atMidnight(d: Date): Date {
  const c = new Date(d);
  c.setHours(0, 0, 0, 0);
  return c;
}

export function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

// Eerst mogelijke bezorgdag: morgen als het nu voor de cutoff is,
// anders overmorgen.
export function earliestDeliveryDate(now = new Date()): Date {
  const base = atMidnight(now);
  const offset = now.getHours() < delivery.cutoffHour ? 1 : 2;
  base.setDate(base.getDate() + offset);
  return base;
}

export function availableDates(now = new Date(), count = 7): Date[] {
  const start = earliestDeliveryDate(now);
  const out: Date[] = [];
  for (let i = 0; i < count; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    out.push(d);
  }
  return out;
}

// Volgende cutoff-moment (vandaag 13:00 als dat nog niet voorbij is, anders morgen 13:00)
export function nextCutoff(now = new Date()): Date {
  const c = new Date(now);
  c.setHours(delivery.cutoffHour, 0, 0, 0);
  if (now.getTime() >= c.getTime()) c.setDate(c.getDate() + 1);
  return c;
}

export function msUntilCutoff(now = new Date()): number {
  return nextCutoff(now).getTime() - now.getTime();
}

export function beforeCutoff(now = new Date()): boolean {
  return now.getHours() < delivery.cutoffHour;
}

const WEEKDAYS = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
const MONTHS = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];

export function formatDateNL(d: Date): string {
  return `${WEEKDAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

export function formatDateShort(d: Date): string {
  return `${WEEKDAYS[d.getDay()].slice(0, 2)} ${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`;
}

export function labelForDate(d: Date, now = new Date()): string {
  const earliest = earliestDeliveryDate(now);
  const diff = Math.round((atMidnight(d).getTime() - earliest.getTime()) / 86400000);
  if (diff === 0) return beforeCutoff(now) ? 'Morgenochtend' : 'Eerst mogelijk';
  return formatDateNL(d);
}

// --- Ref + opslag ------------------------------------------
export function makeRef(): string {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `DB-${n}`;
}

export function getOrders(): Order[] {
  if (!hasLS()) return [];
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    return raw ? (JSON.parse(raw) as Order[]) : [];
  } catch {
    return [];
  }
}

export function saveOrder(order: Order): void {
  if (!hasLS()) return;
  try {
    const all = getOrders();
    all.unshift(order);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(all.slice(0, 50)));
    localStorage.setItem(LAST_REF_KEY, order.ref);
  } catch {
    /* negeer opslagfouten in de demo */
  }
}

export function getOrderByRef(ref: string): Order | undefined {
  return getOrders().find((o) => o.ref === ref);
}

export function getLastRef(): string | null {
  if (!hasLS()) return null;
  try {
    return localStorage.getItem(LAST_REF_KEY);
  } catch {
    return null;
  }
}
