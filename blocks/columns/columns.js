/**
 * columns — side-by-side cells (Block Collection shape); `talking` variant: the black
 * "Talking Proof" text + image band.
 * Contract: design/components/columns.json
 * @variants block: talking (default none)
 */

const isCta = (el) => {
  if (el.tagName !== 'P') return false;
  const links = el.querySelectorAll('a');
  return links.length === 1 && el.textContent.trim() === links[0].textContent.trim();
};

function wrap(className) {
  const w = document.createElement('div');
  w.className = className;
  return w;
}

function decorateTextCol(col) {
  const kids = [...col.children];
  if (!kids.length) return;
  col.classList.add('columns-text-col');
  const lead = wrap('columns-lead');
  const body = wrap('columns-body');
  const actions = wrap('columns-actions');
  kids.forEach((el) => {
    if (isCta(el)) actions.append(el);
    else if (!lead.childElementCount && !body.childElementCount && !actions.childElementCount) {
      lead.append(el);
    } else body.append(el);
  });
  [lead, body, actions].forEach((w) => { if (w.childElementCount) col.append(w); });
}

export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`columns-${cols.length}-cols`);

  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      const pic = col.querySelector('picture, img');
      if (pic && col.children.length === 1) {
        col.classList.add('columns-img-col');
        return;
      }
      decorateTextCol(col);
    });
  });
}
