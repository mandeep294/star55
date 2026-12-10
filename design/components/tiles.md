---
id: tiles
version: 0.1.0
lifecycle: interim
---

# Tiles

## 1. Requirements

## 2. Rules and reasons

a row of three image tiles. Variants: `stories` (video tiles: play button opens a
video modal with share links) and `quick` (each tile is one link; optional overlay text).
Contract: design/components/tiles.json
Schema: stardust/eds-schema/index.json (the two "tiles" sections)

Authoring rows: one row per tile — image cell | body cell (classified by content):
  - image (<picture>/<img>)
  - body: optional <h4> title + <p> line (rendered over a bottom shadow), and one link
    alone in its paragraph:
      stories → the video (player.vimeo.com / youtube URL, or an .mp4); the link's
                aria-label, if authored, labels the play button
      quick   → the tile's destination (its target attribute is kept)

@ew-exempt <p> tile link / video source — config, never displayed
