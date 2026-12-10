---
id: columns
version: 0.1.0
lifecycle: interim
---

# Columns

## 1. Requirements

## 2. Rules and reasons

side-by-side cells (Block Collection shape); `talking` variant: the black
"Talking Proof" text + image band.
Contract: design/components/columns.json
Schema: stardust/eds-schema/index.json (section "talking")

Authoring rows: one row, one cell per column. An image-only cell becomes the image
column; a text cell holds a lead line, body paragraph(s) and CTA paragraph(s)
(<strong><a> → button), which are MOVED into .columns-lead / .columns-body /
.columns-actions wrappers so the variant can style them without classing the
authored elements.
