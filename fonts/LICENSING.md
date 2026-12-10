# Font licensing — REQUIRED BEFORE GOING LIVE

The site self-hosts the source site's own webfont files for fidelity. Two of them are
commercial and must be licensed for self-hosting/embedding on the delivery domain before
anything is published to `aem.live`.

| File | Family (declared in `styles/fonts.css`) | Foundry / source | License status |
|---|---|---|---|
| `proxima-nova-400.woff2` | `proxima-nova` 400, alias `proxima_novaregular` | Mark Simonson Studio via Adobe Fonts (Typekit) | **UNCONFIRMED — proprietary** |
| `proxima-nova-500.woff2` | `proxima-nova` 500, alias `proxima_novathin` | Mark Simonson Studio via Adobe Fonts (Typekit) | **UNCONFIRMED — proprietary** |
| `proxima-nova-600.woff2` | `proxima-nova` 600, alias `proxima_novasemibold` | Mark Simonson Studio via Adobe Fonts (Typekit) | **UNCONFIRMED — proprietary** |
| `proxima-nova-700.woff2` | `proxima-nova` 700, alias `proxima_novabold` | Mark Simonson Studio via Adobe Fonts (Typekit) | **UNCONFIRMED — proprietary** |
| `fontawesome-webfont.woff2` | `FontAwesome` (video-modal share icons) | Font Awesome 4 (Fonticons) | SIL OFL 1.1 — redistributable |

Adobe Fonts licenses web use through a Typekit kit served from Adobe's CDN; serving the
woff2 files from this repository is not covered by that kit unless Wipro's Adobe agreement
says so. Confirm with the owner before go-live.

## Remove path (if the license cannot be confirmed)

1. Delete the four `proxima-nova-*.woff2` files from `fonts/`.
2. Delete the eight proxima `@font-face` rules from `styles/fonts.css`.
3. The token stacks (`--pn`, `--pnr`, `--pnsb`, `--pnb`, `--pnt` in `design/tokens`, generated
   into `styles/tokens.css`) fall back to `Arimo, sans-serif` with no code change.
   Alternatively load the face from the owner's own Adobe Fonts kit — that is a `head.html`
   decision for the owner and adds a third-party CSS dependency.
