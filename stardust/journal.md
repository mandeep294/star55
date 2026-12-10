# Journal — stardust:replica · https://www.wipro.com/ (homepage, bounded-single)

## extract (2026-12-09)
Captured the homepage (chromium-fallback), 10 headings, 27 CTAs, 44 images; harvested CSS, Typekit proxima-nova (4 weights), media and both videos from the page's own responses. Re-captured 2026-12-10 after the live site changed its two-column feature.

## preserve-direction
Bounded-single promotion; register empty (pure replica); 28 dynamic findings triaged in stardust/dynamic-features.md (tags/consent and the form backend are owner decisions; locales out of scope).

## recreate
Prototype stardust/prototypes/index-proposed.html + index.css, authored from source-spec measurements and lifted rules; source-spec compare at 0 section deltas both widths. Header mega menu + region picker generated verbatim from the capture; video popups with share links; entrance reveal and hover zoom from observed motion.

## source-fidelity-gate
1440: pixel 1.25%, Δh 0; 360: aligned 0.84%, Δh 0; content-diff 0 🔴 / 0 🟡 with 164 owner-accepted items (one responsive menu, three video popups); source's own labels mirrored verbatim (owner declined the label clean-up). Header contract closed with 1 instrument + 2 accept-residual classes (open-panel spacing). Motion: 6 parity. Approved by the user 2026-12-10.

## handoff (2026-12-10)
Converted, awaiting upload from the UI. Blocks: hero (video), columns (talking), tiles (stories, quick), cards (insights), duo, header, footer, contact-form widget; content/index|nav|footer.plain.html; styles/tokens.css generated; fonts self-hosted with fonts/LICENSING.md. Local gates: block-roundtrip --ew exit 0 (page + each block), lint exit 0, design-validate 0; davids-model-lint red only on D4 (local image srcs, inapplicable here); qa-gate 5 non-defect fails (no h1 on the source, fixed header, schema pairing, 2560 cap). Preview gates (content-diff/pixel on a published origin) not run: no preview in Experience Catalyst. The boilerplate Roboto fonts the conversion had removed were restored.
