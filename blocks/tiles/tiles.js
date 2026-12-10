/**
 * tiles — a row of three image tiles. Variants: `stories` (video tiles: play button opens a
 * video modal with share links) and `quick` (each tile is one link; optional overlay text).
 * Contract: design/components/tiles.json
 * @variants block: stories | quick (default quick)
 * @ew-exempt <p> tile link / video source — config, never displayed
 */

// The modal's share links point at the page the source shares (verbatim from the source).
const SHARE_URL = encodeURIComponent('https://www.wipro.com/');
const SHARE_LINKS = [
  ['https://twitter.com/intent/tweet?url=', 'Share on Twitter', 'twitter', true],
  ['https://www.facebook.com/sharer/sharer.php?u=', 'Share on Facebook', 'facebook', true],
  ['https://www.linkedin.com/sharing/share-offsite/?url=', 'Share on LinkedIn', 'linkedin', true],
  ['mailto:?subject=Home&body=', 'Email', 'envelope', false],
];
const PLAYER_HOSTS = ['player.vimeo.com', 'www.youtube.com', 'www.youtube-nocookie.com'];

const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
  n.append(...kids);
  return n;
};

const linkOnly = (n) => {
  if (n.tagName !== 'P' && n.tagName !== 'A') return null;
  const a = n.tagName === 'A' ? n : n.querySelector('a');
  if (!a || n.textContent.trim() !== a.textContent.trim()) return null;
  return a;
};

/** Parse an authored href; only http(s) and root-relative targets are accepted. */
function parseUrl(href) {
  try {
    // root-relative paths resolve against this origin (placeholder base for off-page renders)
    const base = /^https?:/.test(window.location.href) ? window.location.href : 'https://localhost/';
    const url = new URL(href, base);
    return /^https?:$/.test(url.protocol) ? url : null;
  } catch {
    return null;
  }
}

const isPlayer = (url) => url && url.protocol === 'https:' && PLAYER_HOSTS.includes(url.hostname);
const isMp4 = (url) => url && /\.mp4$/i.test(url.pathname);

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

function buildModal(id, url, src) {
  const links = SHARE_LINKS.map(([base, label, icon, blank]) => {
    const a = el('a', { href: `${base}${SHARE_URL}`, 'aria-label': label });
    if (blank) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
    a.append(el('i', { class: `fa fa-${icon}`, 'aria-hidden': 'true' }));
    return a;
  });
  const shareIcon = el('img', {
    src: `${window.hlx?.codeBasePath || ''}/images/share-icon.png`,
    alt: '',
    'aria-label': 'Share',
    width: '21',
    height: '21',
  });
  const player = isPlayer(url)
    ? el('iframe', { 'data-src': url.href, allow: 'autoplay; fullscreen', allowfullscreen: '' })
    : el('video', { 'data-src': src, controls: '', playsinline: '' });
  return el(
    'div',
    {
      class: 'video-modal', id, role: 'dialog', 'aria-modal': 'true', hidden: '',
    },
    el(
      'div',
      { class: 'video-modal-dialog' },
      el(
        'div',
        { class: 'video-modal-share' },
        el('button', { type: 'button', class: 'video-modal-share-toggle' }, shareIcon),
        el('div', { class: 'video-modal-share-links' }, ...links),
      ),
      el(
        'button',
        { type: 'button', class: 'video-modal-close', 'aria-label': 'Close' },
        el('span', { 'aria-hidden': 'true' }, 'X'),
      ),
      el('div', { class: 'video-modal-frame' }, player),
    ),
  );
}

function wireModal(btn, modal) {
  const player = modal.querySelector('[data-src]');
  const closeBtn = modal.querySelector('.video-modal-close');
  const close = () => {
    modal.hidden = true;
    player.removeAttribute('src');
    if (player.pause) player.pause();
    btn.focus();
  };
  btn.addEventListener('click', () => {
    player.src = player.dataset.src;
    modal.hidden = false;
    closeBtn.focus();
  });
  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  modal.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

function buildTile(row, nextId) {
  const nodes = rowNodes(row);
  const media = nodes.find((n) => n.matches('picture, img') || n.querySelector('picture, img'));
  let link = null;
  const texts = [];
  nodes.forEach((n) => {
    if (n === media) return;
    const a = linkOnly(n);
    if (a && !link) link = { a, node: n };
    else texts.push(n);
  });

  const url = link ? parseUrl(link.a.getAttribute('href')) : null;
  const video = url && (isPlayer(url) || isMp4(url));
  let tile;
  if (video) {
    tile = el('div', { class: 'tile tile-video' });
  } else if (url) {
    tile = el('a', { class: 'tile', href: link.a.getAttribute('href') });
    ['target', 'rel'].forEach((attr) => {
      if (link.a.hasAttribute(attr)) tile.setAttribute(attr, link.a.getAttribute(attr));
    });
  } else {
    tile = el('div', { class: 'tile' });
  }

  if (media) {
    const pic = media.matches('picture, img') ? media : media.querySelector('picture, img');
    tile.append(media);
    tile.querySelectorAll('img').forEach((img) => img.classList.add('tile-image'));
    if (pic.tagName === 'PICTURE') pic.classList.add('tile-picture');
  }
  if (texts.length) tile.append(el('div', { class: 'tile-shadow' }));

  if (video) {
    const id = nextId();
    const btn = el('button', { class: 'tile-play', type: 'button', 'aria-controls': id });
    const label = link.a.getAttribute('aria-label');
    if (label) btn.setAttribute('aria-label', label);
    tile.append(el('div', { class: 'tile-play-wrap', 'aria-label': 'Play Video' }, btn));
    if (texts.length) tile.append(el('div', { class: 'tile-text' }, ...texts));
    const modal = buildModal(id, url, /^\/(?!\/)/.test(link.a.getAttribute('href')) ? link.a.getAttribute('href') : url.href);
    tile.append(modal);
    wireModal(btn, modal);
  } else if (texts.length) {
    tile.append(el('div', { class: 'tile-text' }, ...texts));
  }

  if (link) link.node.remove();
  return tile;
}

export default function decorate(block) {
  // modal ids continue the page's count, so two stories blocks never collide (EW9: no module state)
  let n = document.querySelectorAll('.video-modal').length;
  const nextId = () => {
    const id = `video-modal-${n}`;
    n += 1;
    return id;
  };
  const tiles = [...block.children].map((row) => buildTile(row, nextId));
  block.replaceChildren(...tiles);
}
