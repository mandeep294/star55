---
id: duo
version: 0.1.0
lifecycle: interim
---

# Duo

## 1. Requirements

## 2. Rules and reasons

two full-height feature columns over a background image; title, description and
CTA rise in on hover/focus (desktop), and each column fades up when scrolled into view.
Contract: design/components/duo.json
Schema: stardust/eds-schema/index.json (section "duo")

Authoring rows: one row per column, cells in any order —
  - background image (<picture>/<img>)
  - title <p> (accent glyphs in <em>), description <p>
  - CTA: <strong><a> alone in its paragraph (button convention)
Elements are MOVED into .duo-bg / .duo-title / .duo-desc / .duo-button wrappers.
