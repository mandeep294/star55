/**
 * cards — a list of cards (Block Collection shape: one row per card, image cell + body
 * cell). `insights` variant: the homepage's 2 × 3 mosaic of colour tiles with a
 * "READ MORE ▶" bar; tile colour and image side follow the card's position (the source's
 * mosaic), so authors never set a colour.
 * Contract: design/components/cards.json
 * @variants block: insights (default none)
 */

const isLinkOnly = (el) => {
  if (el.tagName !== 'P') return false;
  const links = el.querySelectorAll('a');
  return links.length === 1 && el.textContent.trim() === links[0].textContent.trim()
    && !el.querySelector('picture, img');
};

function wrap(className) {
  const w = document.createElement('div');
  w.className = className;
  return w;
}

function decorateBody(div) {
  const kids = [...div.children];
  const title = wrap('cards-card-title');
  const desc = wrap('cards-card-desc');
  const action = wrap('cards-card-action');
  kids.forEach((el) => {
    if (/^H[1-6]$/.test(el.tagName)) title.append(el);
    else if (isLinkOnly(el)) action.append(el);
    else desc.append(el);
  });
  [title, desc, action].forEach((w) => { if (w.childElementCount) div.append(w); });
}

export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      const media = div.querySelector('picture, img');
      if (media && div.children.length === 1) {
        div.className = 'cards-card-image';
      } else {
        div.className = 'cards-card-body';
        decorateBody(div);
      }
    });
    ul.append(li);
  });
  block.replaceChildren(ul);
}
