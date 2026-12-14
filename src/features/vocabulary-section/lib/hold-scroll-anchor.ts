import {
  scrollAnchorLinePixels,
  termViewSettleMilliseconds,
} from '@/data/motion.tokens';

const userScrollEvents = ['wheel', 'touchmove'] as const;
const keepScrolling = () => undefined;

export function holdScrollAnchor(container: HTMLElement) {
  const anchors = container.querySelectorAll('[data-scroll-anchor]');
  const anchor = [...anchors].find(
    element => element.getBoundingClientRect().bottom > scrollAnchorLinePixels,
  );
  return anchor ? holdInPlace(anchor) : keepScrolling;
}

function holdInPlace(anchor: Element) {
  const anchorTop = anchor.getBoundingClientRect().top;
  const settleAt = performance.now() + termViewSettleMilliseconds;
  let frame = 0;

  function stop() {
    cancelAnimationFrame(frame);
    for (const type of userScrollEvents) {
      window.removeEventListener(type, stop);
    }
  }

  function hold() {
    const drift = anchor.getBoundingClientRect().top - anchorTop;
    const hasDrifted = drift !== 0;
    if (hasDrifted) window.scrollBy(0, drift);
    const hasSettled = performance.now() >= settleAt;
    if (hasSettled) stop();
    else frame = requestAnimationFrame(hold);
  }

  for (const type of userScrollEvents) {
    window.addEventListener(type, stop, { passive: true });
  }
  frame = requestAnimationFrame(hold);
  return stop;
}
