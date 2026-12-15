# APEX AUTOMOTIVE

**Exceptional automobiles. Extraordinary experiences.**

A premium luxury dealership website built as a **demonstration project**. It is not an authorised
dealer, it does not represent or endorse any manufacturer, and it contains no real inventory,
enquiries or transactions.

Every vehicle record, price, mileage and specification is fictional demonstration content created
for presentation purposes. Contact details and the WhatsApp number are placeholders that render in a
clearly-labelled demo state.

## Stack

Vite 6 · TypeScript 5.6 (strict) · React 18 · React Router 6 · GSAP 3 · Zustand 5 · three.js /
R3F / drei (lazy, optional) · Vercel

## Getting started

```bash
npm install
npm run dev          # http://localhost:5173
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | `tsc --noEmit && vite build` → `dist/` |
| `npm run preview` | Serve the production build |
| `npm run typecheck` | Type check only |

> Port 5173 is occupied by an unrelated application on the build machine. Use
> `npm run dev -- --port 5180 --strictPort` if 5173 is taken.

## Documentation

| Document | Contents |
| --- | --- |
| [`docs/DESIGN-DIRECTION.md`](docs/DESIGN-DIRECTION.md) | Principles, colour, typography, layout, photography, motion, accessibility, iconography |
| [`docs/TECHNICAL-ARCHITECTURE.md`](docs/TECHNICAL-ARCHITECTURE.md) | Stack, directory structure, tokens, 3D architecture, code splitting, state, performance, limitations, next phase |
| [`docs/ASSET-REGISTER.md`](docs/ASSET-REGISTER.md) | Every image/font/library with source URL, licence and restrictions |

## Editing the site

Almost everything you would want to change lives in one file:

- **`src/data/dealership.ts`** — identity, contact placeholders, WhatsApp config, navigation, social.
- **`src/data/vehicles.ts`** — the inventory records.
- **`src/data/images.ts`** — every image URL, by key.
- **`src/styles/tokens.css`** — colour, type, spacing, radius, shadow, motion, layout.

Components never use a raw colour or spacing value. To change the look of the site, change the
tokens — not the components.

## Enabling the 3D studio

The vehicle studio ships as a high-resolution photographic viewer with working pan, zoom, view
selection, keyboard control and full-screen. It is built to accept a real model instead.

To enable it, pass a licensed model URL:

```tsx
<VehicleStudio modelUrl="/models/vehicle.glb" ... />
```

`three.js` is code-split behind that branch, so it is only downloaded when a model is actually
rendered. See `docs/TECHNICAL-ARCHITECTURE.md` §4 for why no bundled model exists.

## Licence

Demonstration project. Third-party assets are licensed individually — see
[`docs/ASSET-REGISTER.md`](docs/ASSET-REGISTER.md).