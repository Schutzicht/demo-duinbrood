# Duinbrood

Demo voor een premium versbrood-bezorgdienst voor de campings van Dishoek, in samenwerking met Bakkerij Bliek. Concept en bouw door **Agensea**.

> Demo, niet voor publicatie. Naam, teksten en prijzen zijn richtinggevend. Sfeerbeelden zijn AI-gegenereerd.

## Concept

Gasten op een van de zes partnercampings in Dishoek bestellen voor **13:00** uit het volledige assortiment van Bliek. De volgende ochtend ligt het, vers gebakken, **tussen 08:00 en 09:00** klaar op het broodpunt van hun camping.

## Stack

- Astro 6 + Tailwind v4 (`@tailwindcss/vite`)
- Lenis (smooth scroll), scroll-reveal, fluid clamp-typografie
- Fraunces (display) + Inter (UI), warm ambachtelijk palet
- Winkelmandje en bestellingen volledig client-side via `localStorage` (geen backend nodig)
- Merkbeelden via Nano Banana Pro (Gemini 3 Pro Image)

## Draaien

```bash
npm install
npm run dev          # http://localhost:4368
npm run build        # statische build naar dist/
```

## Pagina's

| Route | Inhoud |
| --- | --- |
| `/` | Home: hero, ritueel, hoe het werkt, favorieten, bolus, campings, Bliek |
| `/assortiment` | Volledig Bliek-assortiment per categorie, toevoegen aan mand |
| `/hoe-het-werkt` | Bezorgtijdlijn, besteltijd 13:00, venster 08:00-09:00, FAQ |
| `/campings` | De zes campings + gestileerde bezorgkaart |
| `/bakkerij-bliek` | Het verhaal van de samenwerking |
| `/bestellen` | Afrekenen: camping, bezorgdag (live cutoff-countdown), bezorggegevens |
| `/bevestiging` | Bevestiging met bestelnummer en overzicht |

## Beelden genereren

```bash
npm run generate:images                  # ontbrekende beelden
npm run generate:images -- --force       # alles opnieuw
npm run generate:images -- --only=hero --force
```

Vereist `GEMINI_API_KEY` (in `~/.zshrc` of `.env`). Beelden landen in `public/img/`.

## Datalaag aanpassen

- `src/data/products.ts` - assortiment + prijzen
- `src/data/campings.ts` - de zes campings
- `src/data/site.ts` - merk, contact, besteltijd en bezorgvenster
