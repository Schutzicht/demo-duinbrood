// Winkelmandje voor Duinbrood. Client-side, bewaard in localStorage.
// SSR-veilig: alle localStorage-toegang is afgeschermd.

import { findProduct, type Product } from '../data/products';

const KEY = 'duinbrood-cart-v1';
const EVENT = 'duinbrood-cart-changed';

export type Cart = Record<string, number>; // productId -> aantal

export interface CartLine {
  product: Product;
  qty: number;
  lineTotal: number;
}

function hasLS(): boolean {
  try {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  } catch {
    return false;
  }
}

export function getCart(): Cart {
  if (!hasLS()) return {};
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Cart) : {};
  } catch {
    return {};
  }
}

function saveCart(cart: Cart): void {
  if (!hasLS()) return;
  try {
    localStorage.setItem(KEY, JSON.stringify(cart));
  } catch {
    /* opslag vol of niet beschikbaar; demo werkt door zonder persistentie */
  }
  notify();
}

export function notify(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(EVENT));
  }
}

export function onCartChange(cb: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => cb();
  window.addEventListener(EVENT, handler);
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) cb();
  });
  return () => window.removeEventListener(EVENT, handler);
}

export function addItem(id: string, qty = 1): void {
  const cart = getCart();
  cart[id] = (cart[id] || 0) + qty;
  if (cart[id] <= 0) delete cart[id];
  saveCart(cart);
}

export function setQty(id: string, qty: number): void {
  const cart = getCart();
  if (qty <= 0) delete cart[id];
  else cart[id] = qty;
  saveCart(cart);
}

export function removeItem(id: string): void {
  const cart = getCart();
  delete cart[id];
  saveCart(cart);
}

export function clearCart(): void {
  saveCart({});
}

export function cartCount(): number {
  return Object.values(getCart()).reduce((sum, q) => sum + q, 0);
}

export function cartLines(): CartLine[] {
  const cart = getCart();
  const lines: CartLine[] = [];
  for (const [id, qty] of Object.entries(cart)) {
    const product = findProduct(id);
    if (!product || qty <= 0) continue;
    lines.push({ product, qty, lineTotal: product.price * qty });
  }
  // Sorteer op categorie-volgorde van het assortiment
  return lines;
}

export function cartSubtotal(): number {
  return cartLines().reduce((sum, l) => sum + l.lineTotal, 0);
}
