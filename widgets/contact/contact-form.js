/**
 * contact-form — the homepage contact form (source: Marketo form 1755), markup only.
 * The form is NOT wired: the backend is an owner decision (stardust/dynamic-features.md,
 * row f-form-mktoform-1755, regulated personal data). Submitting is stopped here so no
 * field value ever lands in a URL.
 *
 * It also owns its section's head: the authored statement paragraph above the widget gets
 * the source's anchor (#contactUs, the header's "Contact Us" target) and its entrance reveal.
 * @param {Element} widget the widget root (div.contact-form)
 */
function revealOnScroll(el) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  el.classList.add('reveal');
  const check = () => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
      el.classList.add('animate');
      window.removeEventListener('scroll', check);
    }
  };
  window.addEventListener('scroll', check, { passive: true });
}

export default function decorate(widget) {
  const section = widget.closest('.section');
  if (section && !document.getElementById('contactUs')) section.id = 'contactUs';
  const head = section && section.querySelector('.default-content-wrapper');
  if (head) revealOnScroll(head);

  const form = widget.querySelector('form');
  if (form) form.addEventListener('submit', (e) => e.preventDefault());
}
