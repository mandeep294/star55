/**
 * duo — two full-height feature columns over a background image; title, description and
 * CTA rise in on hover/focus (desktop), and each column fades up when scrolled into view.
 * Contract: design/components/duo.json
 */

const isCta = (el) => {
  if (el.tagName !== 'P') return false;
  const links = el.querySelectorAll('a');
  return links.length === 1 && el.textContent.trim() === links[0].textContent.trim();
};

function wrap(className, ...kids) {
  const w = document.createElement('div');
  w.className = className;
  w.append(...kids);
  return w;
}

function rowNodes(row) {
  const out = [];
  [...row.children].forEach((cell) => {
    let kids = [...cell.children];
    if (kids.length === 1 && kids[0].tagName === 'P' && kids[0].querySelector('picture, img')) {
      kids = [...kids[0].children];
    }
    out.push(...kids);
  });
  return out;
}

function buildCol(row) {
  const nodes = rowNodes(row);
  const col = wrap('duo-col');
  const media = nodes.find((n) => n.matches('picture, img') || n.querySelector('picture, img'));
  const bg = wrap('duo-bg');
  if (media) bg.append(media);
  col.append(bg);

  const text = wrap('duo-text');
  const ctas = [];
  const prose = [];
  nodes.forEach((n) => {
    if (n === media) return;
    if (isCta(n)) ctas.push(n);
    else prose.push(n);
  });
  if (prose[0]) text.append(wrap('duo-title', prose[0]));
  if (prose.length > 1) text.append(wrap('duo-desc', ...prose.slice(1)));
  if (ctas.length) text.append(wrap('duo-button', ...ctas));
  col.append(text);
  return col;
}

/** Entrance reveal, as on the source: a column fades and rises in once scrolling brings it in. */
function reveal(cols) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let pending = [...cols];
  pending.forEach((c) => c.classList.add('reveal'));
  const check = () => {
    pending = pending.filter((c) => {
      if (c.getBoundingClientRect().top < window.innerHeight * 0.9) {
        c.classList.add('animate');
        return false;
      }
      return true;
    });
    if (!pending.length) window.removeEventListener('scroll', check);
  };
  window.addEventListener('scroll', check, { passive: true });
}

export default function decorate(block) {
  const cols = [...block.children].map(buildCol);
  block.replaceChildren(...cols);
  reveal(cols);
}
