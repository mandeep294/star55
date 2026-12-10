---
id: hero
version: 0.1.0
lifecycle: interim
---

# Hero

## 1. Requirements

## 2. Rules and reasons

full-bleed banner; `video` variant: desktop video, mobile image, centred CTA.
Contract: design/components/hero.json
Schema: stardust/eds-schema/index.json (section "hero")

Authoring rows (any order, classified by content):
  - image (<picture>/<img>) — the mobile banner (and LCP image)
  - video link — a lone link to an .mp4; mounted after first load (desktop only)
  - CTA link — <strong><a> (button convention); its aria-label is kept as authored

@ew-exempt <p> video source link — config, never displayed
