/**
 * footer — the purple legal bar: copyright, legal links, social icons.
 * Contract: design/components/footer.json
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/** The fragment path; local preview (`aem up --html-folder content`) serves it under /content. */
function chromePath(name) {
  const meta = getMetadata(name);
  let path = meta ? new URL(meta, window.location).pathname : `/${name}`;
  const local = ['localhost', '127.0.0.1'].includes(window.location.hostname);
  if (local && window.location.pathname.startsWith('/content/') && !path.startsWith('/content/')) {
    path = `/content${path}`;
  }
  return path;
}

function div(className, ...kids) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...kids);
  return d;
}

export default async function decorate(block) {
  const fragment = await loadFragment(chromePath('footer'));
  const sections = fragment ? [...fragment.children] : [];
  const nodes = sections.flatMap((s) => [...s.querySelectorAll('.default-content-wrapper > *')]);

  const bar = div('site-footer');
  bar.id = 'accessFooter';
  const list = nodes.find((n) => n.tagName === 'UL');
  const social = nodes.find((n) => n !== list && n.querySelector('a img, a picture'));
  const copy = nodes.filter((n) => n !== list && n !== social);

  bar.append(div('site-footer-copy', ...copy));
  if (list) {
    list.classList.add('site-footer-links');
    bar.append(list);
  }
  const icons = div('site-footer-social');
  if (social) icons.append(...social.querySelectorAll('a'));
  bar.append(icons);

  block.replaceChildren(div('site-footer-wrap', bar));
}
