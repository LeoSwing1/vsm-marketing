/**
 * Page-change curtain with the VSM logo. Clicking a link: playing reels pause and the curtain fades in (120 ms);
 * Astro swaps the page underneath; once the new page has initialised (and at least MIN_MS has passed, so it never
 * flickers) the curtain fades out. The heavy work of a navigation happens while the curtain is up, so nothing
 * visible stutters. The curtain element is transition:persist, so it survives the swap.
 */
const MIN_MS = 380;
let shownAt = 0;
const el = () => document.getElementById('page-loader');

export function bindPageLoader(): void {
  document.addEventListener('astro:before-preparation', () => {
    document.querySelectorAll('video').forEach((v) => v.pause());
    document.documentElement.classList.add('is-navigating');
    shownAt = performance.now();
    el()?.classList.add('on');
  });
}

/** Call when the new page has finished initialising. */
export function hidePageLoader(): void {
  const node = el();
  if (!node?.classList.contains('on')) return;
  const wait = Math.max(0, MIN_MS - (performance.now() - shownAt));
  setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(() => {
    node.classList.remove('on');
    document.documentElement.classList.remove('is-navigating');
  })), wait);
}
