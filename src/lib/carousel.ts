import { reducedMotion, registerCarousel } from './carousel-motion';

interface CarouselOptions {
  interval: number;
  onShow?: (slide: HTMLElement, manual: boolean) => void;
  onStart?: (slide: HTMLElement) => void;
  onRead?: (slide: HTMLElement) => void;
}

export function initializeCarousel(root: HTMLElement, { interval, onShow, onStart, onRead }: CarouselOptions) {
  const stage = root.querySelector<HTMLElement>('[data-carousel-stage]')!;
  const slides = [...stage.querySelectorAll<HTMLElement>('[data-carousel-slide]')];
  const controls = root.querySelector<HTMLElement>('[data-carousel-controls]')!;
  const previous = controls.querySelector<HTMLButtonElement>('[data-carousel-previous]')!;
  const next = controls.querySelector<HTMLButtonElement>('[data-carousel-next]')!;
  const rotation = controls.querySelector<HTMLButtonElement>('[data-carousel-rotation]')!;
  const choices = [...controls.querySelectorAll<HTMLButtonElement>('[data-carousel-choice]')];
  const announcement = controls.querySelector<HTMLElement>('[data-carousel-announcement]')!;
  let index = 0;
  let paused = false;
  let resumedOnControl = false;
  let swipeStart: Touch | undefined;
  let animations: Animation[] = [];

  function updateControls() {
    const label = `${paused ? 'Play' : 'Pause'} ${rotation.dataset.carouselRotation}`;
    rotation.setAttribute('aria-label', label);
    rotation.title = label;
    rotation.toggleAttribute('data-paused', paused);
  }

  function settleTransition() {
    for (const animation of animations) animation.cancel();
    animations = [];
    stage.querySelector('[data-leaving]')?.removeAttribute('data-leaving');
  }

  function transition(outgoing: HTMLElement, incoming: HTMLElement, direction: number) {
    if (reducedMotion.matches || !incoming.animate) return;
    const shift = direction * 100;
    const timing = { duration: 360, easing: 'cubic-bezier(.22,.65,.32,1)' };
    outgoing.setAttribute('data-leaving', '');
    const exit = outgoing.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${-shift}%)` }], timing);
    exit.onfinish = () => outgoing.removeAttribute('data-leaving');
    const enter = incoming.animate([{ transform: `translateX(${shift}%)` }, { transform: 'translateX(0)' }], timing);
    animations = [exit, enter];
  }

  function show(position: number, direction: number, manual = false) {
    if (manual) {
      paused = true;
      updateControls();
      motion.restart();
    }
    if (position !== index) {
      settleTransition();
      const outgoing = slides[index];
      if (outgoing.contains(document.activeElement)) next.focus({ preventScroll: true });
      outgoing.hidden = true;
      outgoing.inert = true;
      outgoing.setAttribute('aria-hidden', 'true');
      choices[index].setAttribute('aria-pressed', 'false');

      index = position;
      const incoming = slides[index];
      incoming.hidden = false;
      incoming.inert = false;
      incoming.removeAttribute('aria-hidden');
      choices[index].setAttribute('aria-pressed', 'true');
      onShow?.(incoming, manual);
      transition(outgoing, incoming, direction);
    }
    if (manual) announcement.textContent = slides[index].dataset.slideSummary ?? slides[index].getAttribute('aria-label') ?? '';
  }

  function step(direction: number, manual = true) {
    show((index + direction + slides.length) % slides.length, direction, manual);
  }

  const motion = registerCarousel({
    root, stage, pauseOnHover: stage, interval, advance: () => step(1, false),
    onRotationStart: () => onStart?.(slides[index]),
    isPaused: () => paused || swipeStart !== undefined,
    allowsFocus: (focus) => focus === rotation && resumedOnControl,
  });
  previous.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  choices.forEach((choice, position) => {
    choice.addEventListener('click', () => show(position, Math.sign(position - index), true));
  });
  controls.addEventListener('keydown', (event) => {
    const position = choices.indexOf(event.target as HTMLButtonElement);
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      const direction = event.key === 'ArrowLeft' ? -1 : 1;
      event.preventDefault();
      const from = position === -1 ? index : position;
      const destination = (from + direction + slides.length) % slides.length;
      if (position !== -1) choices[destination].focus();
      show(destination, direction, true);
    } else if (position !== -1 && (event.key === 'Home' || event.key === 'End')) {
      const destination = event.key === 'Home' ? 0 : slides.length - 1;
      event.preventDefault();
      choices[destination].focus();
      show(destination, Math.sign(destination - index), true);
    }
  });
  rotation.addEventListener('click', () => {
    paused = !paused;
    resumedOnControl = !paused;
    if (paused) onRead?.(slides[index]);
    updateControls();
    announcement.textContent = paused ? 'Automatic rotation paused.' : 'Automatic rotation enabled.';
    motion.update();
  });
  rotation.addEventListener('focusout', () => { resumedOnControl = false; });
  stage.addEventListener('focusin', () => {
    settleTransition();
    onRead?.(slides[index]);
  });
  stage.addEventListener('click', (event) => {
    if (!(event.target as Element).closest('a[data-view]')) return;
    paused = true;
    onRead?.(slides[index]);
    updateControls();
    motion.update();
  });

  stage.addEventListener('touchstart', (event) => {
    swipeStart = event.touches.length === 1 ? event.touches[0] : undefined;
    motion.update();
  }, { passive: true });
  stage.addEventListener('touchcancel', () => {
    swipeStart = undefined;
    motion.update();
  });
  stage.addEventListener('touchend', (event) => {
    if (!swipeStart) return;
    const start = swipeStart;
    swipeStart = undefined;
    motion.update();
    const end = [...event.changedTouches].find(({ identifier }) => identifier === start.identifier);
    if (!end) return;
    const x = end.clientX - start.clientX;
    const y = end.clientY - start.clientY;
    if (Math.abs(x) >= 48 && Math.abs(x) > 1.5 * Math.abs(y)) step(x < 0 ? 1 : -1);
  }, { passive: true });

  slides.forEach((slide, position) => {
    slide.hidden = position !== 0;
    slide.inert = position !== 0;
    if (position !== 0) slide.setAttribute('aria-hidden', 'true');
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');
  });
  root.classList.add('is-enhanced');
  root.setAttribute('aria-roledescription', 'carousel');
  controls.hidden = false;
  updateControls();
  reducedMotion.addEventListener('change', settleTransition);
}
