interface Carousel {
  root: HTMLElement;
  stage: HTMLElement;
  pauseOnHover: HTMLElement;
  interval: number;
  advance: () => void;
  onRotationStart?: () => void;
  isPaused?: () => boolean;
  allowsFocus?: (element: Element | null) => boolean;
}

interface RegisteredCarousel extends Carousel {
  visible: boolean;
  hovered: boolean;
}

export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const carousels: RegisteredCarousel[] = [];
let owner: RegisteredCarousel | undefined;
let timer: ReturnType<typeof setTimeout> | undefined;

function rotationCandidate() {
  if (reducedMotion.matches || document.hidden || document.querySelector('#media-viewer[open]')) return;

  const visible = carousels.filter((carousel) => carousel.visible);
  const focus = document.activeElement;
  const focused = visible.find(({ root }) => root.contains(focus));
  const carousel = focused ?? visible.find(({ hovered }) => hovered) ?? visible[0];

  if (!carousel || carousel.hovered || carousel.isPaused?.()) return;
  if (focused && !focused.allowsFocus?.(focus)) return;
  return carousel;
}

function schedule(restart = false) {
  const candidate = rotationCandidate();
  if (candidate !== owner) {
    owner?.root.removeAttribute('data-rotating');
    owner = candidate;
    owner?.root.setAttribute('data-rotating', '');
    owner?.onRotationStart?.();
  } else if (!restart) {
    return;
  }

  clearTimeout(timer);
  if (!candidate) return;
  timer = setTimeout(() => {
    // A dialog or focus change can arrive just before a pending tick.
    if (rotationCandidate() === candidate) candidate.advance();
    schedule(true);
  }, candidate.interval);
}

const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    const carousel = carousels.find(({ stage }) => stage === entry.target);
    if (carousel) carousel.visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
  }
  schedule();
}, { threshold: [0, 0.25] });

document.addEventListener('visibilitychange', () => schedule());
reducedMotion.addEventListener('change', () => schedule());
const viewer = document.querySelector('#media-viewer');
if (viewer) {
  new MutationObserver(() => schedule()).observe(viewer, { attributeFilter: ['open'] });
}

export function registerCarousel(options: Carousel) {
  const carousel = { ...options, visible: false, hovered: false };
  carousels.push(carousel);
  carousels.sort((a, b) => (a.root.compareDocumentPosition(b.root) & Node.DOCUMENT_POSITION_FOLLOWING) ? -1 : 1);

  for (const type of ['pointerenter', 'pointerleave'] as const) {
    carousel.pauseOnHover.addEventListener(type, (event) => {
      if (event.pointerType === 'touch') return;
      carousel.hovered = type === 'pointerenter';
      schedule();
    });
  }
  carousel.root.addEventListener('focusin', () => schedule());
  carousel.root.addEventListener('focusout', () => requestAnimationFrame(() => schedule()));
  observer.observe(carousel.stage);

  return { update: () => schedule(), restart: () => schedule(true) };
}
