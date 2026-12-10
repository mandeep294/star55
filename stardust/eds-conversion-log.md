# EDS conversion log — Wipro homepage (replica, Phase 5 handoff)

Source prototype: `stardust/prototypes/index-proposed.html` + `index.css` (approved, gated).
Runtime: vanilla aem-boilerplate (`stardust/runtime-contract.json`). Run inside Experience Catalyst:
no DA writes, no preview/publish; content written as `content/<page>.plain.html` only.

## Block inventory

| Block / unit | Kind | Purpose | Decode tier | Authored shape |
|---|---|---|---|---|
| `hero` (variant `video`) | stock name, rewritten | video banner: desktop mp4 (mounted 1.5 s after `load`), mobile image (eager, high priority), "Watch Now" pill | template-slotted (node-slotting) | rows: image · video link · `<strong><a>` CTA (classified by content) |
| `columns` (variant `talking`) | stock block, extended | black "Talking Proof" text + image band | template-slotted | one row: text cell (lead `<p>`, body `<p>`, CTA `<p>`) · image cell |
| `tiles` (variants `stories`, `quick`) | bespoke | 3-up image tiles; stories = play button + video modal (share links, close X, Vimeo iframe / mp4 on open); quick = whole-tile link, optional overlay text | reconstructive (row per tile) | rows: image · body (`<h4>` + `<p>` + one link alone in its paragraph) |
| `cards` (variant `insights`) | stock block, rewritten EW-safe | 2 × 3 mosaic of colour tiles with "READ MORE ▶" bar; colour + image side by position | reconstructive (row per card) | rows: image · body (`<h2><strong>`, optional desc `<p>`, link `<p>`) |
| `duo` | bespoke | two 900 px feature columns over background images; hover/focus reveal (≥ 1025), scroll entrance reveal | reconstructive (row per column) | rows: image · title `<p>` (accent in `<em>`), desc `<p>`, `<strong><a>` CTA |
| statement | default content | "Every day, Wipro leverages…How can we help you?" | n/a | one `<p>` in the contact section, styled via `.contact-form-container .default-content-wrapper` |
| `contact-form` | widget (`widgets/contact/contact-form.{html,css,js}`) | Marketo-style contact form, markup only, NOT wired; also owns `#contactUs` + the statement's entrance reveal | n/a (code) | one link `/widgets/contact/contact-form.html` |
| `header` | chrome, template-slotted | logo, mega menus (hover ≥ 769 + click, chevron 300 ms), region picker (regions → countries → back), burger menu, mobile Back | template-slotted from `/nav` (3 sections: brand, menu `<ul>`, tools: social `<p>` + geo `<ul>`) |
| `footer` | chrome, template-slotted | copyright, 3 legal links, 4 social icons | template-slotted from `/footer` (3 sections) |

Contracts: `design/components/{hero,columns,tiles,cards,duo,header,footer}.json` (+ `.md`, lifecycle interim).
`design-validate.mjs design` → 0 errors, 1 warning (Stitch lint not installed — expected).

## Decisions locked

- **D11 names**: Block Collection names reused where the content model fits (`hero`, `columns`, `cards`);
  bespoke names only where none fits (`tiles` = the prototype's own class, `duo` = prototype class).
- **Stories + quick tiles = one `tiles` block + variants** (same tile CSS on the source; only behaviour differs).
- **Insight colours and image side are positional** (`nth-child(6n+k)` colours, `4n+3/4n+4` image-right) —
  six colour words would delegate a design decision to authors (D6/#134).
- **Contact form is a widget**, per `stardust/dynamic-features.md` row `f-form-mktoform-1755`. Country list
  copied verbatim from the prototype (240 options incl. the source's duplicate "Serbia"). Submit is
  `preventDefault`-ed so no personal data lands in a URL (prototype `action="#"` would GET the fields into
  the query string); the backend stays an owner decision.
- **Statement** stays default content in the widget's section; the widget sets `section#contactUs` (the
  header's "Contact Us" target) and the entrance reveal. Breakpoint 834-portrait br-hiding kept
  (mobile-first: hidden by default, restored at `(width >= 835px), (orientation: landscape)`).
- **Verbatim accessible names** kept as authored attributes: hero CTA `aria-label` with raw span markup,
  READ MORE `aria-label="<b>READ MORE</b>"`, duo "Learn More for …", play buttons' "Default Play icon for …"
  (authored on each video link, copied to the generated button), hidden "*" labels in the form,
  `role="heading" aria-level="5"` on the first duo title. No new aria-labels added.
- **Modal chrome generated in `tiles.js`** (same on all three modals, no visible words): share links to
  Twitter/Facebook/LinkedIn/Email with the source's encoded `https://www.wipro.com/` target, verbatim
  aria-labels, FontAwesome glyphs, close "X" (aria-hidden), "Play Video" wrapper label.
- **Header UI strings generated** (chrome, client-side): "Back", "‹ Back To Regions",
  "<Region> Sub Menu Opened" (sr-only), the " › " glyphs. The mega title repeats the trigger label
  (presentational clone). About Wipro's flat 17-link list renders as columns of 6 (the source layout).
- **Owner-accepted simplifications kept**: one responsive menu; three working video popups.
- **Fonts**: proxima-nova 400/500/600/700 + the four alias families + FontAwesome self-hosted in
  `styles/fonts.css`; stacks `proxima-nova, arimo, sans-serif` (unquoted, lowercased by stylelint's
  `value-keyword-case`; family names are case-insensitive). Per instruction, no `-fallback` metric face was
  added to the stacks (deploy Step 4 principle 3 deviation — CLS on font swap is a deployed-URL check).
- **Tokens**: `:root` lifted from the prototype into `styles/styles.css`, moved to `design/tokens`
  (`from-css --force`; previous tokens saved at `stardust/.work/tokens.pre-deploy.json`), generated into
  `styles/tokens.css` (linked in `head.html`), `lint:tokens` + `lint:breakpoints` wired into `npm run lint`.
  `--nav-height` 81 px / 110 px (≥ 769) reserves the fixed header.
- **All media copied into the project**: `images/` (27 files), `video/` (2 mp4), `fonts/`. Content image
  srcs are root-relative local paths (EMA's uploader rehosts them).
- **Mobile-first CSS**: every prototype `max-width` query rewritten as base + `(width >= 769px)` /
  `(width >= 1025px)`; hover zoom at `(width >= 1201px)`; mega hover at `(hover: hover) and (width >= 769px)`.
  `header.js` clears the mobile `is-open`/`is-sub` state when the viewport crosses to desktop.
- **Local preview hook**: header/footer prefix `/content` to the fragment path only on `localhost` when the
  page itself is under `/content/` (the dev server's `--html-folder content` mount). Inert in production.
- **Class names kebab-cased** (stylelint `selector-class-pattern`); the prototype's `contact__form` became
  `contact-fields` (not `contact-form`, which is the widget root).

## Gates (local only)

| Gate | Result |
|---|---|
| `section-schema.mjs` → `stardust/eds-schema/index.json` | 7 sections (the six insight `<article>`s are not `<section>`s, so not in the schema) |
| `block-roundtrip --blocks <name> --ew` (hero, columns, tiles, cards, duo) | each exit 0, 0 structural 🔴 |
| `block-roundtrip --ew` (whole page) | exit 0 — EW editable 31/38, dead 0, duplicated 0, exempt 7 (declared config links) |
| `ew-editability-probe --simulate-editor` | exit 0, 0 edit-mode drift after the READ MORE height fix |
| `davids-model-lint content/` | exit 2 — **only** 24 × D4 "img src not fully qualified" (local srcs, mandated in EMA; D4 is inapplicable there); 0 other 🔴; 1 🟡 D1 (hero = genuine bespoke video component) |
| `qa-gate` (local preview) | 30 ok / 5 fail, all explained below |
| `npm run lint` (ESLint airbnb + Stylelint + tokens + breakpoints) | exit 0 (1 pre-existing warning in the vendored `stardust/scripts/deploy/sanitise.js` copy) |
| `design-validate.mjs design` | exit 0, 1 warning |
| render / CLS / content-diff / pixel gates on a preview URL | not run: no preview in Experience Catalyst |

qa-gate fails: (1) no `<h1>` — the prototype has none; adding one would change approved content; (2) header
"renders empty" — its content is `position: fixed`, the block box is 0 px tall by design; (3)+(4) unit-count
pairings are off by one because the schema has no insights section (tiles#5 is paired with `duo`, contact#7
with the widget root); the blocks render 3 quick tiles and 7 form rows; (5) content cap 1200 @ 2560 — the
approved prototype is fluid at 2560 (measured: identical widths prototype vs EDS for every band; the form is
capped at 1200/648 inside), so the sizing-file cap is not a prototype fact.

## Local preview vs prototype

Measured with `stardust/.work/probes/compare.mjs` (36 element pairs: rect, font-size, family, colour, display)
and driven with `stardust/.work/probes/drive.mjs`.
- **1440**: document height 5435 = 5435; every pair within 2 px; mega panels 1024×655 / 1024×427 at (208,100)
  identical; geo panel 340×358 identical; chevron 0.3 s; modal opens with the Vimeo iframe / mp4, closes on X,
  Escape and backdrop; hero video mounts after load; 0 page errors.
- **360**: document height 7821 vs 7838 (−17 px): insight cards 5 and 6 are 8.4 px shorter each — their
  source titles end in `<br>&nbsp;` (a whitespace-only line the pipeline drops, #112); cards 1–4 match.
  Burger menu, mega in menu, Back button, group toggles behave identically (nav panel 221 px wide at x=139
  exactly as the prototype, whose `margin-left: 139px` also applies there).

## Residuals / for the owner

- **Font licensing**: proxima-nova is Adobe Fonts (proprietary), self-hosted for fidelity —
  `fonts/LICENSING.md`; confirm before publishing to aem.live.
- **Contact form backend** not wired (owner decision).
- **Video hosting**: `video/novartisvideo.mp4` is 24 MB and the hero mp4 9.3 MB, served from the code origin;
  check code-bus size limits or move them to the media bus / an external host.
- No `<h1>` on the page (as on the approved prototype).
- Insight cards 5–6: −8.4 px each at ≤ 768 (see above).
- The hero's hidden play link (`.hero__play`, `display: none` on the prototype at all widths) is not rebuilt.
- Modal share links are pinned to the source page URL `https://www.wipro.com/` (verbatim).
- `hero` default look now carries the video-banner styles (only the `video` variant is used).
- Favicon: the captured `stardust/current/assets/favicon.png` ships as `/favicon.png` (one `head.html` link); the boilerplate `favicon.ico` file is still in the repo and still answers `/favicon.ico`.
- `stardust/scripts/rollout/site-index.mjs` by default writes a generated block into the root `AGENTS.md`
  and `README.md`; that was reverted and the index regenerated with `--no-agents --no-readme`.

## Anti-patterns avoided

Value-slotting (all blocks move authored nodes), classes on authored elements for layout (wrappers carry
classes), `<header>` emitted in block DOM (#107 — the chrome bar is a `div.site-header`), JS-hidden reveal
content without JS (reveal classes are added by block JS and skipped under reduced motion), module-scope
imports in content blocks (round-trip harness inlines them), font loads in `head.html`.
