---
id: cards
version: 0.1.0
lifecycle: interim
---

# Cards

## 1. Requirements

## 2. Rules and reasons

a list of cards (Block Collection shape: one row per card, image cell + body
cell). `insights` variant: the homepage's 2 × 3 mosaic of colour tiles with a
"READ MORE ▶" bar; tile colour and image side follow the card's position (the source's
mosaic), so authors never set a colour.
Contract: design/components/cards.json
Schema: stardust/eds-schema/index.json (the six article.insight bands)

Authoring rows: one row per card —
  1. image (<picture>/<img>, alt = the image description)
  2. body: heading (<h2>), optional description <p>, a link alone in its paragraph

Body elements are MOVED into .cards-card-title / .cards-card-desc / .cards-card-action
wrappers (EW1/EW2) — nothing is rebuilt from text.
