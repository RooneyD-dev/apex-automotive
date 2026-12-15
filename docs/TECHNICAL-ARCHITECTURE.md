# Technical Architecture — APEX AUTOMOTIVE

How the site is put together, why, and what a future contributor needs to know.

---

## 1. Stack

| Concern | Choice | Why |
|---|---|---|
| Build tool | Vite 6 | Instant dev start, efficient production bundling, first-class React support |
| Language | TypeScript 5.6 (`strict`, `noUnusedLocals`, `noUnusedParameters`) | Catches dead props and typos at build time |
| UI | React 18.3 | Function components only; no class components |
| Routing | React Router 6.28 | Nested layout route + lazy route modules |
| Motion | GSAP 3.12 + ScrollTrigger | Timeline control for the preloader and hero clip reveal |
| State | Zustand 5 | Three booleans and a phase enum — anything heavier would be over-engineering |
| 3D | three + @react-three/fiber + @react-three/drei | **Isolated behind `React.lazy`** — see §4 |
| Deployment | Vercel (SPA rewrite in `vercel.json`) | Zero-config static hosting |

No backend. No authentication, CRM, payments, database or API. Every "interaction" is a local
demonstration.

---

## 2. Directory structure

```
src/
  app/App.tsx            route table + preloader gate
  components/
    buttons/             ArrowLink, ActionButton, WhatsAppButton
    forms/               EnquiryForm (4 modes, demo-only)
    gallery/             Gallery + full-screen lightbox
    layout/              Navbar, Footer, ScrollToTop, Layout
    navigation/          Logo, Navbar
    preloader/           cinematic GSAP preloader
    ui/                  Media (image + dark fallback), Reveal
    vehicle/             VehicleCard
  hooks/
    useReveal.ts         GSAP ScrollTrigger reveal + prefersReducedMotion()
    useDocumentMeta.ts   title / description / OG / canonical
  data/
    dealership.ts        central identity + contact config  ← edit this first
    images.ts            every image URL, by key
    vehicles.ts          12 mock inventory records
    types.ts             Vehicle interface
  sections/              home + page composition blocks
  pages/                 routed pages (one folder each with its CSS)
  store/useUIStore.ts    menu / preloader / studio-fullscreen state
  three/                 GLBViewer (lazy) + VehicleStudio (static fallback)
  styles/                tokens.css (single source) + base.css
docs/                    ASSET-REGISTER, DESIGN-DIRECTION, TECH-ARCHITECTURE
```

**Rule:** CSS lives next to the component it belongs to and is imported from that component, so
deleting a component deletes its styles with it. Only `tokens.css` and `base.css` are global.

---

## 3. Design token system

`src/styles/tokens.css` is the single source of truth for colour, type scale, spacing (4/8 base),
radius, shadow, easing, duration and layout metrics. Component CSS references tokens exclusively —
**no raw colour or spacing values appear in any component**, which is why re-theming is a single-file
change. Base primitives (`.container`, `.section--dark/graphite/light`, `.eyebrow`, `.display`,
`.serif`, `.media`) live in `base.css`.

---

## 4. The pluggable 3D architecture

This is the most important structural decision to understand.

**The problem:** no clean-rights free GLB model of a branded supercar exists. Paid models
(TurboSquid SKU 2653168) carry editorial-use restrictions and licences that forbid shipping the file
openly; free Sketchfab CC-BY models are inconsistent in quality and imply trademark association with
a visible brand.

**The decision:** build the *architecture* now, ship the *photographic fallback* now, and swap in a
licensed model later without touching anything else.

`VehicleStudio.tsx` accepts `modelUrl: string | null`:

- `modelUrl = null` → a high-resolution photographic viewer with **working** Front / Rear / Interior /
  Detail view tabs, working drag-to-pan, working `+`/`−` zoom (1×–3×), zoom-percentage readout,
  Reset, keyboard arrow view switching, Escape-to-exit, and real full-screen. Nothing is simulated.
- `modelUrl = 'https://…/car.glb'` → the same chrome surrounds a real R3F `Canvas` with `OrbitControls`
  and lighting, and `three` is fetched as a **separate 1,053 kB lazy chunk that never loads on any
  other route.**

Enabling 3D later is one line: pass `modelUrl` to `<VehicleStudio>` from `VehicleDetail.tsx` (or from
`dealership.ts` as site config). Everything else — full-screen, view tabs, reduced-motion handling,
layout — already works.

---

## 5. Routing & code splitting

`App.tsx` gates the site on the preloader (`phase !== 'done'`) and lazy-loads every route except
`Home`. Resulting load profile:

- Entry JS 113 kB (41 kB gzip) — React, Router, and nothing else
- `motion` (GSAP) 71 kB — loaded with the entry because the preloader needs it
- Per-route chunks 1–13 kB each
- `three` 1,053 kB (293 kB gzip) — **only** when `modelUrl` is supplied

CSS is code-split per route automatically.

---

## 6. State

Zustand, three fields, no persistence:

| Field | Purpose |
|---|---|
| `menuOpen` | mobile navigation overlay |
| `preloaderPhase` | `loading` → `revealing` → `done` |
| `studioFullscreen` | studio full-screen mode |

Inventory filtering is **URL state**, not React state — `Inventory.tsx` reads and writes
`URLSearchParams`, so filters are shareable, back/forward work, and reload preserves the view.

---

## 7. Performance

- Images lazy by default; hero uses `fetchPriority="high"` and the preloader preloads it.
- Unsplash URLs request 1800–2200px with `auto=format&q=82` — the `auto=format` param serves WebP to
  browsers that accept it. This keeps real bytes low without a build-time image pipeline.
- `will-change: transform` on the studio image and hero only.
- `content-visibility` is deliberately **not** used — it interacts badly with ScrollTrigger reveals.
- Manual chunks isolate `three` and `motion` so vendor code caches independently.

---

## 8. Accessibility

- Semantic HTML throughout: `header`, `nav`, `main`, `article`, `aside`, `dl`, `figure`.
- 2px champagne `:focus-visible` outline with 4px offset on every control.
- All icon-only buttons have `aria-label`; decorative SVGs are `aria-hidden`.
- `prefers-reduced-motion: reduce` collapses CSS transitions globally **and** every GSAP timeline
  checks `prefersReducedMotion()` at runtime — the preloader reduces to an instant state, reveals
  become immediate, and the studio disables its zoom transition.
- Lightbox and studio full-screen lock `body` scroll, close on Escape, and use `role="dialog"` +
  `aria-modal`.
- Body text contrast ≥4.5:1; champagne accent on obsidian is 4.6:1; light sections use `#4c5259` muted
  text on ivory.
- Touch targets ≥40px at mobile.

---

## 9. Known limitations (honest list)

1. **No 3D model** — architectural fallback only, pending a licensed asset (§4).
2. **Photography is generic** — Unsplash stand-ins, not photographs of the specific mock vehicles;
   several vehicles share images. Documented in `ASSET-REGISTER.md`.
3. **Photographer attribution missing** — Unsplash blocks programmatic lookup (403), so creators
   could not be recorded individually.
4. **Fonts are CDN-served**, not self-hosted (the ITF licence permits self-hosting but it was out of
   scope for this phase).
5. **2 npm audit advisories** (1 moderate, 1 high) — both dev-dependency only, no runtime exposure.
6. **Contact, phone, address, social links are placeholders** and the WhatsApp number is not
   configured, so those CTAs render an explicit demo state rather than a broken link.
7. **No tests** — this phase was verified manually in the browser.

---

## 10. Next phase

1. Acquire a licensed 3D model and pass `modelUrl`.
2. Self-host the four fonts and add `font-display: swap`.
3. Replace placeholder photography with either commissioned or properly attributed stock.
4. Configure a real WhatsApp Business number and real contact details.
5. Wire the enquiry form to a real service and add server-side validation.
6. Add a CI check (`tsc --noEmit && vite build`) and Playwright smoke tests.

---

*See also: `DESIGN-DIRECTION.md`, `ASSET-REGISTER.md`.*