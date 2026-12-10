---
id: header
version: 0.1.0
lifecycle: interim
---

# Header

## 1. Requirements

## 2. Rules and reasons

fixed site header: logo, mega menus (hover on desktop, click everywhere,
chevron 300 ms), the region picker (regions → countries → back) and the mobile menu.
Contract: design/components/header.json

Template-slotted from the authored /nav document (stardust/prototypes/index-proposed.html
header is the DOM spec):
  section 1  brand — the logo link (image inside the link)
  section 2  menu  — one <ul>; an item is a link, or a label + nested <ul> (a mega menu).
             A mega whose items each carry a label + list renders one headed column per
             item (a nested label + list inside a column is an expandable group); a flat
             list of links renders as columns of six.
  section 3  tools — social links paragraph; a <ul> whose one item is the language
             button (flag image + label) with the regions as a nested list: a region is a
             label + list of countries (country name followed by its language links), or
             a single link.
