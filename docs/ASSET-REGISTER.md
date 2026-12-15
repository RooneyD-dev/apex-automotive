# Asset Register — APEX AUTOMOTIVE

Every external asset used by this build is listed here, with its source, licence and intended use.
**Replace all of it with client-supplied, properly licensed assets before any commercial deployment.**

---

## 1. Photography (Unsplash CDN)

Source: `https://images.unsplash.com/photo-<id>` with `?auto=format&fit=crop&w=<width>&q=<quality>`.
Licence: **Unsplash License** — free to use for commercial and non-commercial purposes; no permission
needed; attribution appreciated but not required.
Licence terms: https://unsplash.com/license

All 15 unique URLs below were verified to return HTTP 200 with an image content type at the time of
this build. See `src/data/images.ts` for the registry that references them.

| Asset key | File / use | Unsplash photo ID | Verified |
|---|---|---|---|
| `hero.main` | Hero background | `1544636331-e26879cd4d9b` | 200 |
| `hero.secondary` | Hero secondary | `1503376780353-7e6692767b70` | 200 |
| `urus.front` | Vehicle front | `1544636331-e26879cd4d9b` | 200 |
| `urus.rear` | Vehicle rear | `1552519507-da3b142c6e3d` | 200 |
| `urus.interior` | Vehicle interior | `1583121274602-3e2820c69888` | 200 |
| `urus.wheel` | Wheel detail | `1511919884226-fd3cad34687c` | 200 |
| `porsche.front` | Vehicle front | `1503376780353-7e6692767b70` | 200 |
| `porsche.rear` | Vehicle rear | `1494905998402-395d579af36f` | 200 |
| `porsche.interior` | Vehicle interior | `1520052205864-92d242b3a76b` | 200 |
| `porsche.wheel` | Wheel detail | `1533473359331-0135ef1b58bf` | 200 |
| `g63.front` | Vehicle front | `1542362567-b07e54358753` | 200 |
| `g63.rear` | Vehicle rear | `1580273916550-e323be2ae537` | 200 (PNG) |
| `g63.interior` | Vehicle interior | `1494976388531-d1058494cdd8` | 200 |
| `rolls.front` | Vehicle front | `1610647752706-3bb12232b3ab` | 200 |
| `rolls.rear` | Vehicle rear | `1552519507-da3b142c6e3d` | 200 |
| `rolls.interior` | Vehicle interior | `1449965408869-eaa3f722e40d` | 200 |
| `bentley.front` | Vehicle front | `1580273916550-e323be2ae537` | 200 |
| `bentley.rear` | Vehicle rear | `1493238792000-8113da705763` | 200 |
| `ferrari.front` | Vehicle front | `1552519507-da3b142c6e3d` | 200 |
| `ferrari.rear` | Vehicle rear | `1544636331-e26879cd4d9b` | 200 |
| `ferrari.interior` | Vehicle interior | `1583121274602-3e2820c69888` | 200 |
| `mclaren.front` | Vehicle front | `1511919884226-fd3cad34687c` | 200 |
| `mclaren.rear` | Vehicle rear | `1494905998402-395d579af36f` | 200 |
| `aston.front` | Vehicle front | `1493238792000-8113da705763` | 200 |
| `aston.rear` | Vehicle rear | `1542362567-b07e54358753` | 200 |
| `aston.interior` | Vehicle interior | `1494976388531-d1058494cdd8` | 200 |
| `range.front` | Vehicle front | `1533473359331-0135ef1b58bf` | 200 |
| `range.rear` | Vehicle rear | `1580273916550-e323be2ae537` | 200 |
| `showroom.main` | Services page | `1610647752706-3bb12232b3ab` | 200 |
| `showroom.detail` | Vehicle detail | `1493238792000-8113da705763` | 200 |
| `showroom.architecture` | About page | `1487958449943-2429e8be8625` | 200 |
| `studio.*` | Studio views | (reuses the above IDs) | 200 |

**Full source URL pattern:** `https://images.unsplash.com/photo-<id>?auto=format&fit=crop&w=1800&q=82`

### Restrictions and caveats
- Photographer names were **not** captured during this build. The Unsplash licence does not require
  attribution, but credit should be recorded for the client's own record-keeping.
- The images are **generic automotive/interior photography used as stand-ins**. They are not
  photographs of the specific manufacturers or models in the mock inventory, and several distinct
  vehicles intentionally share photography. This is inherent to a demonstration build with no
  licensed brand assets.
- Any Photograph depicting a visible manufacturer badge or trademark carries that manufacturer's
  trademark. Presenting such imagery alongside a brand name creates a false association risk.
  **This is a known limitation of the demonstration build and must be replaced with either
  client-owned photography or properly licensed stock.**

---

## 2. Typography (self-hosted via CDN)

| Family | Foundry / source | Licence | Use |
|---|---|---|---|
| General Sans | Fontshare (Indian Type Foundry) | ITF Free Font License — free commercial use, self-hosting permitted, no modification/conversion | `--font-display` |
| Cabinet Grotesk | Fontshare (Indian Type Foundry) | ITF Free Font License | `--font-alt` |
| Instrument Serif | Google Fonts (Rodrigo Fuenzalida / OOO) | SIL Open Font License 1.1 | `--font-editorial` |
| Manrope | Google Fonts (Mikhail Sharanda) | SIL OFL 1.1 | `--font-body` |

Licence texts:
- ITF Free Font License: https://www.fontshare.com/license
- SIL OFL 1.1: https://scripts.sil.org/OFL

**Important implementation note.** Fontshare serves only the **first** family in a combined
multi-family URL. Each family therefore requires its own `<link>` in `index.html`. Subsetting and
format conversion are prohibited under the ITF licence — fonts must be loaded as served, not
converted to subsetted woff2.

---

## 3. 3D vehicle models

**None used.** No GLB, GLTF, FBX or USDZ model is shipped with this build.

See `docs/TECHNICAL-ARCHITECTURE.md` §3D Architecture for the reasoning and the exact licensing
options that were rejected or deferred. The GLB viewer is fully implemented and lazy-loaded but has
no model to display.

---

## 4. Iconography

All icons are **inline SVG drawn for this project**. No third-party icon library, no emoji, no icon
font. Stroke weight, corner radius (0) and 24×24 grid are consistent across every icon.

---

## 5. Third-party libraries

All dependencies are open-source and listed in `package.json`. Notably:

| Package | Licence |
|---|---|
| React / React DOM | MIT |
| React Router | MIT |
| Three.js | MIT |
| @react-three/fiber | MIT |
| @react-three/drei | MIT |
| GSAP | "No-charge" standard licence (GSAP is free for most use; a paid Club licence applies to certain premium plugins, none of which are used here) |
| Zustand | MIT |
| Vite / @vitejs/plugin-react | MIT |
| TypeScript | Apache-2.0 |

`npm audit` reports 2 advisories (1 moderate, 1 high) inherited from the Vite 6 toolchain, both in
dev-only code paths with no production exposure. They are not fixed in this build; `npm audit fix`
should be evaluated before any production release.

---

## 6. Content

All vehicle records, prices, mileage, availability, specifications, contact details, social links,
WhatsApp configuration and the dealership identity itself are **fictional demonstration content**
authored for this build. No real dealership, manufacturer, dealer relationship or transaction is
implied. Every page that could be mistaken for an offer carries an explicit demonstration disclaimer.