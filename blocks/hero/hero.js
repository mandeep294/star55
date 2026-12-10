/**
 * hero — full-bleed banner; `video` variant: desktop video, mobile image, centred CTA.
 * Contract: design/components/hero.json
 * @variants block: video (default none)
 * @ew-exempt <p> video source link — config, never displayed
 */

const isVideo = (a) => /\.mp4(\?|$)/i.test(a.getAttribute('href') || '');

function collectNodes(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    let kids = [...cell.children];
    if (kids.length === 1 && kids[0].tagName === 'P' && kids[0].querySelector('picture, img')) {
      kids = [...kids[0].children];
    }
    if (kids.length) out.push(...kids);
    else if (cell.textContent.trim()) {
      // HARNESS-ONLY fallback: bare text cell; DA content always carries a <p>.
      const p = document.createElement('p');
      p.append(...cell.childNodes);
      out.push(p);
    }
  });
  return out;
}

/** Same file, mounted after the page has loaded — the player never delays the page. */
function mountLater(video) {
  const mount = () => setTimeout(() => {
    if (getComputedStyle(video).display === 'none') return;
    video.src = video.dataset.src;
    video.play().catch(() => {});
  }, 1500);
  if (document.readyState === 'complete') mount();
  else window.addEventListener('load', mount, { once: true });
}

export default function decorate(block) {
  const nodes = collectNodes(block);
  const inner = document.createElement('div');
  inner.className = 'hero-inner';

  let video = null;
  const media = nodes.find((n) => n.matches('picture, img') || n.querySelector('picture, img'));
  const links = nodes.filter((n) => n !== media && (n.matches('a') || n.querySelector('a')));

  links.forEach((n) => {
    const a = n.matches('a') ? n : n.querySelector('a');
    if (!isVideo(a) || video) return;
    const href = a.getAttribute('href');
    let src = /^\/(?!\/)/.test(href) ? href : null; // root-relative: served from this origin
    if (!src) {
      try {
        const url = new URL(href);
        if (/^https?:$/.test(url.protocol)) src = url.href;
      } catch {
        return;
      }
    }
    if (!src) return;
    video = document.createElement('video');
    video.className = 'hero-video';
    video.dataset.src = src;
    video.muted = true;
    video.autoplay = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    n.remove();
  });

  if (video) inner.append(video);

  if (media) {
    const box = document.createElement('div');
    box.className = 'hero-media';
    box.append(media);
    const img = box.querySelector('img');
    if (img) {
      img.loading = 'eager';
      img.fetchPriority = 'high';
    }
    inner.append(box);
  }

  const ctas = links.filter((n) => n.isConnected);
  if (ctas.length) {
    const actions = document.createElement('div');
    actions.className = 'hero-actions';
    ctas.forEach((n) => {
      const a = n.matches('a') ? n : n.querySelector('a');
      actions.append(a.closest('p') || a);
    });
    inner.append(actions);
  }

  // leftovers: anything no slot consumed stays visible instead of vanishing
  nodes.filter((n) => n.isConnected && block.contains(n) && !inner.contains(n))
    .forEach((n) => inner.append(n));

  block.replaceChildren(inner);
  if (video) mountLater(video);
}
