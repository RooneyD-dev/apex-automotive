# Design Direction — APEX AUTOMOTIVE

The visual and typographic brief for this build, and the reasoning behind each choice. Everything here
is implemented through `src/styles/tokens.css` — components never contain raw values.

---

## 1. The idea

A premium dealership site should feel like the room you are shown into, not the ad you clicked. That
means: restraint, generous negative space, photography doing the work, and type that behaves like
furniture rather than branding.

Three principles govern every screen:

1. **The car is the hero.** Chrome, navigation and copy stay quiet so photography and specification
   carry the page.
2. **Honesty is part of the luxury.** Because this is a demonstration dealership, every vehicle
   record, price and contact detail is visibly labelled as illustrative. A luxury tone and an
   honest one are not in conflict — the disclaimer is set as an editorial footnote, never as a
   warning strip that breaks the mood.
3. **Motion explains, never decorates.** Every animation answers a question: what changed, where
   it came from, what it relates to.

---

## 2. Colour

A single dark, near-black base with one warm metallic accent. No gradients in the interface.

| Token | Value | Role |
|---|---|---|
| `--c-obsidian` | `#090b0e` | Primary dark surface — the base state of the site |
| `--c-graphite` | `#171a1e` | Secondary dark section, offsetting rhythm |
| `--c-graphite-raised` | `#20242a` | Raised dark panels |
| `--c-porcelain` | `#eae8e2` | Mid neutral |
| `--c-ivory` | `#f4f1ea` | Light section surface / on-dark text |
| `--c-titanium` | `#aeb4ba` | Muted on-dark text |
| `--c-champagne` | `#b6a17a` | **The single accent.** Interactive, focus, key words |
| `--c-champagne-light` | `#d3c09b` | Accent on light surfaces |
| `--c-muted` | `#777d83` | Least important meta text |

Champagne was chosen over gold deliberately: real gold reads gaudy and fails contrast on dark.
Champagne is a desaturated warm bronze that holds 4.5:1 against obsidian, so it can carry both
accent and text roles without a second colour.

Functional derivations (`--c-line-dark`, `--c-surface-dark`, `--c-overlay`, `--c-champagne-wash`) are
computed from the above rather than picked separately, so a single hue change re-themes the site.

**Section rhythm alternates** dark / graphite / light so the long scroll has a pulse rather than one
continuous dark field. The single `--section--light` ivory band (Our Story) is the deliberate
high-contrast moment on the home page.

---

## 3. Typography

Four real, licensed typefaces — deliberately, at the user's request, to prove range in the hero.
Each has one job:

| Token | Typeface | Source | Licence | Job |
|---|---|---|---|---|
| `--font-display` | General Sans | Fontshare | ITF Free | Headlines, vehicle names, section titles |
| `--font-alt` | Cabinet Grotesk | Fontshare | ITF Free | Prices, numbers, tabular data, studio labels |
| `--font-editorial` | Instrument Serif | Google Fonts | SIL OFL 1.1 | **Italic accents only** — one word per headline |
| `--font-body` | Manrope | Google Fonts | SIL OFL 1.1 | Body copy, eyebrows, UI labels |

**Why this pairing works.** General Sans is a geometric grotesque with slightly closed apertures —
authoritative and modern. Instrument Serif italic provides high contrast against it, so the accented
word reads as emphasis rather than decoration. Cabinet Grotesk has narrower, more mechanical spacing,
which is why it carries numerals and prices: `£229,950` in Cabinet tightens optically next to a
General Sans headline. Manrope is the quietest of the four and so takes all body text.

**The accent rule is strict:** exactly one word per headline is set in Instrument Serif italic, in
champagne-light, and it is always the emotional word ("exceptional", "arranging.", "buy", "looking").
Nothing else in the interface uses the serif. This is what stops the type feeling like a sample reel.

Scale is fluid from `--t-micro` (11px, eyebrows) to `--t-display-1` (3.6→10rem, hero). Letter
spacing tightens as size grows (`--ls-tight` −0.045em on display) and opens on uppercase eyebrows
(`--ls-wider` 0.16em).

**Implementation note:** Fontshare serves only the first family in a combined multi-family link, so
each family has its own `<link>`. Subsetting is prohibited under the ITF licence.

---

## 4. Layout & spacing

- Max width `--container: 1512px` with a fluid `--gutter` of `clamp(1.25rem, 4.2vw, 5rem)` — the
  gutter does most of the responsive work so the grid itself can stay simple.
- Section rhythm `--section-y: clamp(5rem, 11vw, 11rem)`, reduced to `clamp(4rem, 16vw, 6rem)` below
  720px where less padding reads as more considered.
- Spacing scale is a 4/8 base (`--s-1` 0.25rem → `--s-12` 8rem). No magic numbers in components.
- Navigation height is a token (`--nav-h`, 84px / 68px mobile) because sticky offsets and the studio
  full-screen height both derive from it.
- **Asymmetry is the house style.** The featured grid is 12 columns with cards spanning 7 / 5+offset /
  4 / 4 — never three equal cards. The enquiry and detail grids are 1.25 : 1 splits so the form gets
  the weight. Cards have no border-radius beyond 4px; luxury editorial layouts do not use soft corners.

---

## 5. Photography

Photography is treated as a full-bleed editorial surface, not a thumbnail:
- Fixed aspect stages with `object-fit: cover`, so the composition is controlled rather than
  intrinsic.
- Dark `--c-surface-dark` placeholders beneath every image (`.media`) so a slow network shows a
  considered dark block instead of a broken icon.
- Native lazy loading below the fold, `fetchPriority="high"` on the hero only.
- Hover states scale the image inside a cropped frame rather than scaling the card — the card never
  moves, the photograph does.

Images are Unsplash CDN links (see `docs/ASSET-REGISTER.md`). They are generic automotive stand-ins,
not photographs of the specific models in the mock inventory, and several vehicles share imagery.
This is a known and disclosed limitation.

---

## 6. Motion

| Duration | Use |
|---|---|
| `--dur-xs` 160ms | Micro state changes — hover, focus |
| `--dur-sm` 260ms | Tabs, zoom cluster, small reveals |
| `--dur-md` 460ms | Image crossfades, panel transitions |
| `--dur-lg` 780ms | Section reveals, curtain moves |
| `--dur-xl` 1200ms | Hero clip-path reveal |

Easings are `--ease-out-expo` (cubic-bezier(0.16, 1, 0.3, 1)) for anything arriving and
`--ease-in-out-quart` for anything travelling. Nothing uses a linear or bounce ease.

**Rules applied:**
- `prefers-reduced-motion: reduce` collapses transitions globally in `base.css` and disables every
  GSAP timeline at the hook level (`useReveal`, `Hero`, `Gallery`, `Preloader` all check).
- Scroll reveals move 42px up over 1.05s. That is slow enough to feel expensive without delaying
  reading.
- The preloader is a real progress read (fonts + hero image) with a 4.8s hard timeout, not a fake
  animation loop.

---

## 7. Accessibility

- Focus is a 2px champagne outline with 4px offset, visible on every interactive element.
- Champagne on obsidian clears 4.5:1 for body text; titanium muted text is used only above 13px at
  ≥4.5:1.
- Light sections use `--c-ink` on ivory with `--text-on-light-muted: #4c5259` rather than grey on
  grey.
- All controls are real `<button>` / `<a>` / `<input>` elements with labels; icon-only buttons carry
  `aria-label`; the gallery and studio lock body scroll and respond to Escape.
- Touch targets are ≥40px on mobile (zoom cluster, view tabs, nav).

---

## 8. Iconography

Every icon is inline SVG authored for this project: 24×24 grid, 1.2–1.4px stroke, no fills, no
rounded caps, square joins. No icon library, no emoji, no icon font. Icons never carry meaning
without a text or `aria-label` companion.

---

## 9. What this direction deliberately avoids

Purple/blue gradient heroes · generic Inter/Geist defaults · three identical feature cards ·
emoji as icons · decorative glassmorphism · border-radius beyond 4px · accent colour used
indiscriminately · fake activity indicators · unlabelled demo data.