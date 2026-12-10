<!-- stardust provenance: skill=stardust:replica (dynamics Phases 1–3) · 2026-12-09T09:11:09Z · curated from stardust/dynamics/dynamic-features.generated-plan.md -->
# Dynamic features — https://www.wipro.com/ (homepage, bounded-single)

## Listings contract
No client-rendered listings were captured (client-rendered 0). The insights tiles and stories are static in the captured DOM and are recreated verbatim.

## Features
| id | class | feature | disposition | target | reproducibility | status |
|---|---|---|---|---|---|---|
| m-modal-trigger-aria-haspopup | M | header mega-menu triggers (What We Do, What We Think, About Wipro) | rebuild-native | runtime | self | pending (header migration) |
| m-modal-trigger-popup-video-share-link | M | video tiles open a video popup | rebuild-native | runtime | self | pending |
| m-modal-trigger-social-image-popup | M | social image popup | rebuild-native | runtime | self | pending |
| v-video-vimeo | V | Vimeo videos in hero/tiles | embed-passthrough | content | self | pending |
| f-form-mktoform-1755 | F | Marketo contact form (9 fields, personal data) | client-only — markup recreated, NOT wired (regulated-pii: owner decides the backend) | widget | needs-business-decision | pending |
| a-cms-app-settings (dataLayer, CQ) | A | AEM/analytics settings objects | decided-out of the static page (not content) | — | self | pending |
| i18n-locale-variants | I18N | en, en-EU, de-EU, en-DE, de-DE locale trees | out of scope for this single-page run | — | needs-business-decision | pending |
| v-iframe-without-src | V | runtime-injected iframe | embed-passthrough | embed | needs-human-capture | pending |

## Decision batch (owner)
- **Tags and consent** (OneTrust, Adobe Launch, GTM, Google Analytics/Ads, Adobe Analytics, Marketo Munchkin, 6sense, LinkedIn/Bing pixels, session replay, Cloudflare insights, scene7, Google APIs): not carried over. Martech is added only on request.
- **Contact form backend**: the form is shown as on the source, but submitting is not wired until the owner picks a backend.
- **Locales**: other locale trees are outside this one-page migration.

## Register
No design deltas are implied by any row. The inconsistency register stays empty.
