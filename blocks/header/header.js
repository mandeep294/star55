/**
 * header — fixed site header: logo, mega menus (hover on desktop, click everywhere,
 * chevron 300 ms), the region picker (regions → countries → back) and the mobile menu.
 * Contract: design/components/header.json
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

const desktop = window.matchMedia('(width >= 769px)');

const asset = (file) => `${window.hlx?.codeBasePath || ''}/images/${file}`;

function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
  n.append(...kids);
  return n;
}

const icon = (cls, w, h) => el('img', {
  class: cls, src: asset('angle-up.svg'), alt: '', width: w, height: h,
});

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

/** The label of a list item: its leading text/inline nodes (or its <p>), before any sub-list. */
function labelNodes(li) {
  const p = li.querySelector(':scope > p');
  if (p && !p.querySelector('a')) return [...p.childNodes];
  const out = [];
  [...li.childNodes].some((n) => {
    if (n.nodeType === 1 && (n.tagName === 'UL' || n.tagName === 'OL')) return true;
    out.push(n);
    return false;
  });
  return out;
}

const subList = (li) => li.querySelector(':scope > ul, :scope > ol');
const ownLink = (li) => li.querySelector(':scope > a, :scope > p > a');

function megaList(items) {
  const ul = el('ul', { class: 'mega-list' });
  items.forEach((li) => {
    const sub = subList(li);
    if (sub) {
      const toggle = el('button', { type: 'button', class: 'mega-group-toggle', 'aria-expanded': 'false' });
      toggle.append(...labelNodes(li), el('span', { class: 'mega-arrow', 'aria-hidden': 'true' }, ' › '));
      const links = [...sub.children].map((x) => el('li', {}, ownLink(x) || ''));
      ul.append(el('li', { class: 'mega-group' }, toggle, el('ul', { class: 'mega-sub' }, ...links)));
    } else {
      const a = ownLink(li);
      if (a) ul.append(el('li', {}, a));
    }
  });
  return ul;
}

function buildMega(id, label, sub) {
  const mega = el('div', { class: 'mega', id, hidden: '' });
  // the panel repeats the trigger's label as its title (presentational copy)
  mega.append(el('p', { class: 'mega-title' }, ...label.map((n) => n.cloneNode(true))));
  const cols = el('div', { class: 'mega-cols' });
  const items = [...sub.children];
  if (items.length && items.every((li) => subList(li))) {
    items.forEach((li) => {
      const heading = el('div', { class: 'mega-heading' }, ...labelNodes(li));
      cols.append(el('div', { class: 'mega-col' }, heading, megaList([...subList(li).children])));
    });
  } else {
    for (let i = 0; i < items.length; i += 6) {
      cols.append(el('div', { class: 'mega-col' }, megaList(items.slice(i, i + 6))));
    }
  }
  mega.append(cols);
  return mega;
}

function buildMenu(navSection) {
  const menu = el('ul', { class: 'site-header-menu' });
  const list = navSection && navSection.querySelector('ul');
  if (!list) return menu;
  [...list.children].forEach((li, i) => {
    const sub = subList(li);
    if (!sub) {
      const a = ownLink(li);
      if (a) menu.append(el('li', { class: 'site-header-item' }, a));
      return;
    }
    const id = `mega-${i}`;
    const label = labelNodes(li);
    const mega = buildMega(id, label, sub);
    const trigger = el('button', {
      type: 'button',
      class: 'site-header-trigger',
      'aria-haspopup': 'true',
      'aria-expanded': 'false',
      'aria-controls': id,
    });
    trigger.append(...label, icon('site-header-chevron', '15', '9'));
    menu.append(el('li', { class: 'site-header-item site-header-item-menu' }, trigger, mega));
  });
  return menu;
}

function buildCountry(li) {
  const nodes = [...li.childNodes];
  const first = nodes.findIndex((n) => n.nodeType === 1 && n.tagName === 'A');
  const name = el('span', { class: 'geo-country' }, ...(first < 0 ? nodes : nodes.slice(0, first)));
  const langs = el('span', { class: 'geo-langs' }, ...(first < 0 ? [] : nodes.slice(first)));
  return el('li', {}, name, langs);
}

function buildGeo(langItem) {
  const wrap = el('div', { class: 'site-header-geo' });
  if (!langItem) return wrap;
  const flag = langItem.querySelector('img');
  const holdsFlag = (n) => n === flag || (n.nodeType === 1 && n.contains(flag));
  const label = labelNodes(langItem).filter((n) => !holdsFlag(n));
  if (flag) {
    flag.classList.add('site-header-flag');
    flag.closest('picture')?.replaceWith(flag);
  }
  const btn = el('button', {
    class: 'site-header-lang',
    type: 'button',
    'aria-haspopup': 'true',
    'aria-expanded': 'false',
    'aria-controls': 'geoMenu',
  });
  if (flag) btn.append(flag);
  btn.append(el('span', {}, ...label), icon('site-header-geo-chevron', '15', '25'));

  const geo = el('div', { class: 'geo', id: 'geoMenu', hidden: '' });
  const regions = subList(langItem);
  [...(regions ? regions.children : [])].forEach((li, r) => {
    const countries = subList(li);
    if (!countries) {
      const a = ownLink(li);
      if (!a) return;
      a.classList.add('geo-region');
      a.replaceChildren(el('h4', {}, ...a.childNodes));
      geo.append(a);
      return;
    }
    const name = labelNodes(li);
    const region = el('div', {
      class: 'geo-region', role: 'menuitem', 'aria-haspopup': 'true', 'aria-expanded': 'false', tabindex: '0',
    });
    const announce = `${name.map((n) => n.textContent).join('').trim()} Sub Menu Opened`;
    region.append(el('h4', {}, ...name, el('span', {}, ' › ')));
    const panel = el(
      'div',
      { class: 'geo-countries', id: `geo-menu-${r}`, hidden: '' },
      el('div', { class: 'sr-only', 'aria-live': 'polite' }, announce),
      el('div', { class: 'geo-back-row' }, el('button', { type: 'button', class: 'geo-back' }, '‹ Back To Regions')),
      el('ul', {}, ...[...countries.children].map(buildCountry)),
    );
    geo.append(el('div', { class: 'geo-group' }, region, panel));
  });
  wrap.append(btn, geo);
  return wrap;
}

function wire(bar) {
  const panelOf = (b) => document.getElementById(b.getAttribute('aria-controls'));
  const closeAll = (except) => bar.querySelectorAll('[aria-expanded="true"][aria-controls]').forEach((b) => {
    if (b === except) return;
    b.setAttribute('aria-expanded', 'false');
    const p = panelOf(b);
    if (p) p.hidden = true;
  });
  bar.querySelectorAll('.site-header-trigger, .site-header-lang').forEach((btn) => btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = btn.getAttribute('aria-expanded') !== 'true';
    closeAll(btn);
    btn.setAttribute('aria-expanded', String(open));
    const p = panelOf(btn);
    if (p) p.hidden = !open;
    bar.classList.toggle('is-sub', open && bar.classList.contains('is-open'));
  }));
  bar.querySelector('.site-header-back').addEventListener('click', (e) => {
    e.stopPropagation();
    closeAll(null);
    bar.classList.remove('is-sub');
  });
  bar.querySelectorAll('.mega-group-toggle').forEach((btn) => btn.addEventListener('click', () => {
    btn.setAttribute('aria-expanded', String(btn.getAttribute('aria-expanded') !== 'true'));
  }));
  bar.querySelectorAll('.geo-group').forEach((group) => {
    const region = group.querySelector('.geo-region');
    const countries = group.querySelector('.geo-countries');
    const show = (on) => {
      countries.hidden = !on;
      region.setAttribute('aria-expanded', String(on));
    };
    region.addEventListener('click', (e) => { e.stopPropagation(); show(countries.hidden); });
    region.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(countries.hidden); }
    });
    group.querySelector('.geo-back').addEventListener('click', (e) => { e.stopPropagation(); show(false); });
  });
  const geo = bar.querySelector('.geo');
  if (geo) geo.addEventListener('click', (e) => e.stopPropagation());
  const burger = bar.querySelector('.site-header-burger');
  burger.addEventListener('click', (e) => {
    const open = !bar.classList.contains('is-open');
    bar.classList.toggle('is-open', open);
    e.currentTarget.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', () => closeAll(null));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(null); });
  // the mobile menu state never carries over to the desktop layout
  desktop.addEventListener('change', () => {
    if (!desktop.matches) return;
    bar.classList.remove('is-open', 'is-sub');
    burger.setAttribute('aria-expanded', 'false');
  });
}

export default async function decorate(block) {
  const fragment = await loadFragment(chromePath('nav'));
  const sections = fragment ? [...fragment.children] : [];
  const [brand, navSection, tools] = sections;

  const bar = el('div', { class: 'site-header', id: 'accessNavigation' });

  const logo = brand && brand.querySelector('a');
  if (logo) {
    const img = brand.querySelector('picture, img');
    if (img && !logo.contains(img)) logo.append(img);
    logo.classList.add('site-header-logo');
    bar.append(logo);
  }

  bar.append(el('button', { class: 'site-header-back', type: 'button', tabindex: '-1' }, ' Back ', icon('', '10', '17')));
  bar.append(el('nav', { class: 'site-header-nav' }, buildMenu(navSection)));

  const social = el('div', { class: 'site-header-social' });
  const socialP = tools && [...tools.querySelectorAll('p')].find((p) => p.querySelector('img'));
  if (socialP) social.append(...socialP.childNodes);
  bar.append(social);

  const langItem = tools && tools.querySelector('ul > li');
  bar.append(buildGeo(langItem));

  const burger = el('button', { class: 'site-header-burger', type: 'button', 'aria-expanded': 'false' });
  burger.innerHTML = '<svg width="30" height="30" viewBox="0 0 100 100" aria-hidden="true"><rect width="80" height="10" x="10" y="25" rx="5"></rect><rect width="80" height="10" x="10" y="45" rx="5"></rect><rect width="80" height="10" x="10" y="65" rx="5"></rect></svg>';
  bar.append(burger);

  block.replaceChildren(el('div', { class: 'site-header-wrap' }, bar));
  wire(bar);
}
