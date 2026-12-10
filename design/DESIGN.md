---
name: "Wipro"
colors:
  text: "#202020"
  purple-default: "#2b0060"
  purple-ink: "#372358"
  button-dark: "#382356"
  footer-bg: "#1b0056"
  field-border: "#a1b2c4"
---

# Wipro

<!-- stardust:provenance writtenBy: stardust:replica · mode: bounded-single ·
     synthesizedFrom: stardust/current/pages/index.json, stardust/prototypes/index.css -->

# Wipro — design (captured, preserved)

Descriptive spec of https://www.wipro.com/ as it renders today. Same-design migration: nothing here is a new
direction; every value is lifted from the live page (stardust/replica/spec, stardust/replica/capture).

## Type
- Family: proxima-nova (Adobe Fonts / Typekit; files self-hosted from the live page's own responses), weights 400, 500, 600, 700.
  The source also addresses the same files through alias families (proxima_novaregular / semibold / bold / thin).
- Ramp (desktop → mobile): feature titles 40/52 semibold; "Talking Proof" 36/43.2 → 40.5/48.6; statement 38/41.8 → 19/20.9;
  card titles 24/28.8 bold; tile headings 24.75/37.1; body 18/27; nav 20/30; footer 18/27.
- Form opt-out line uses Roboto (no captured file; rendered with Arimo — stardust/replica/font-subst.txt).

## Colour
- Ink #202020 on white; brand purple #2b0060 (buttons, ink on white pills), #372358, #382356 (submit);
- Footer #1b0056; card tiles #3498b3, #00a796, #39cccc, #4b7bff, #1b6aa8, #746fa8; accent link teal #297f94; field border #a1b2c4.

## Layout
- Full-bleed bands; 1440 reference; 3-up image tiles (gutter 24, side 12); 2 × 3 insight mosaic of image + colour tiles;
  two-column feature 900px tall; fixed white header 110px (80px mobile); mobile switch at 768px.

## Components
- Pill buttons (radius 100, white on dark); video banner; text + image; image tiles with bottom shadow and play button;
  insight cards with READ MORE ▶ bar; two-column reveal feature; statement; contact form (Marketo look); mega-menu header; region picker.
