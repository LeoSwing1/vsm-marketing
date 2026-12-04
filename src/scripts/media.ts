/**
 * Media slots. Drop files into /public/media with the names set in src/content/site.ts:
 *   <figure class="media" data-src="media/domin8-reel.mp4">  -> muted looping video
 *   <figure class="media" data-src="media/team.jpg">         -> image
 *   <li data-logo="media/logos/oram.svg">ORAM Jewellers</li>     -> logo replaces the name once it loads
 * A missing file keeps the designed poster / text, so the layout never breaks.
 */
/** Visitors on data saver or a slow connection get photos only: no reels are downloaded for them. */
export const lite = (): boolean => {
  // posters only when the visitor has asked to save data (Data Saver) or is on 2G; reels play everywhere else, as agreed
  const c = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return !!c?.saveData || /(^|-)2g$/.test(c?.effectiveType ?? '');
};

/** Every reel on the site shows its cover/poster for this long (1 s) after it comes into view, then starts playing. */
export const PREVIEW_MS = 1000;

/** Videos whose play() the browser refused (e.g. iPhone Low Power Mode); retried on the visitor's first tap. */
const refused = new Set<HTMLVideoElement>();
let unlockBound = false;
const bindUnlock = () => {
  if (unlockBound) return;
  unlockBound = true;
  const onScreen = (v: HTMLVideoElement) => { const r = v.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; };
  const retry = () => refused.forEach((v) => {
    if (!v.isConnected) { refused.delete(v); return; }
    if (onScreen(v)) v.play().then(() => refused.delete(v)).catch(() => {});
  });
  ['pointerdown', 'touchstart', 'keydown'].forEach((t) => addEventListener(t, retry, { passive: true }));
};

/** Play `video()` once `el` has been on screen for PREVIEW_MS; pause as soon as it leaves. Returns a cleanup. */
export function playWhenSeen(el: Element, video: () => HTMLVideoElement | null | undefined): () => void {
  let t = 0;
  let seen = false;
  bindUnlock();
  // the video may still be on its way when the preview ends: keep checking while the card stays on screen
  const tryPlay = () => {
    if (!seen) return;
    const v = video();
    if (!v) { t = window.setTimeout(tryPlay, 250); return; }
    v.play().then(() => refused.delete(v)).catch(() => refused.add(v));
  };
  const io = new IntersectionObserver(([e]) => {
    clearTimeout(t);
    seen = e.isIntersecting;
    if (seen) t = window.setTimeout(tryPlay, PREVIEW_MS);
    else video()?.pause();
  }, { threshold: 0.25 });
  io.observe(el);
  return () => { clearTimeout(t); io.disconnect(); };
}

export function initMedia(): void {
  const load = (el: HTMLElement) => {
    const src = el.dataset.src!, alt = el.dataset.alt ?? '';
    const isVideo = /\.(mp4|webm|mov)$/i.test(src);
    if (isVideo && lite()) { // poster only
      if (el.dataset.poster) { const img = new Image(); img.className = 'media-el'; img.alt = alt; img.decoding = 'async'; img.onload = () => el.classList.add('has-media'); img.src = el.dataset.poster; el.appendChild(img); }
      return;
    }
    const node = isVideo ? document.createElement('video') : new Image();
    node.className = 'media-el';
    const ok = () => el.classList.add('has-media');
    const fail = () => { node.remove(); el.classList.remove('has-media'); };
    if (node instanceof HTMLVideoElement) {
      Object.assign(node, { muted: true, loop: true, playsInline: true, preload: 'auto' });
      node.setAttribute('muted', ''); node.setAttribute('playsinline', '');
      if (el.dataset.poster) node.poster = el.dataset.poster;
      node.addEventListener('playing', () => el.classList.add('is-playing'));
      // poster for 1 s, then play; pauses whenever it is off screen, so hidden reels never use battery
      playWhenSeen(el, () => node);
      node.setAttribute('aria-label', alt);
      node.addEventListener('loadeddata', ok, { once: true });
      node.addEventListener('error', fail, { once: true });
      node.src = src;
    } else {
      node.alt = alt; node.decoding = 'async';
      node.addEventListener('load', ok, { once: true });
      node.addEventListener('error', fail, { once: true });
      node.src = src;
    }
    el.appendChild(node);
  };
  const slots = [...document.querySelectorAll<HTMLElement>('.media[data-src]')].filter((el) => el.dataset.src);
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target); load(e.target as HTMLElement);
  }), { rootMargin: '200px' });
  // gallery items stay hidden until their photo exists, so they can't be observed: load those directly
  // data-play="view" (homepage reel marquee): each reel loads as it approaches the screen (from either side, since
  // the row drifts left), shows its poster for PREVIEW_MS once visible, then plays; it pauses again when it drifts off.
  const queue = (el: HTMLElement) => load(el);
  const viewIo = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { viewIo.unobserve(e.target); queue(e.target as HTMLElement); }
  }), { rootMargin: '0px 200px 0px 200px', threshold: 0.01 });
  slots.filter((s) => s.dataset.play === 'view').forEach((s) => { if (!lite()) viewIo.observe(s); });
  slots.filter((s) => !s.dataset.play && !s.classList.contains('gallery-item')).forEach((s) => io.observe(s));
  // gallery photos sit in a sideways strip: load them all together once the strip is ~1 screen away (not at page load)
  const galleryItems = slots.filter((s) => s.classList.contains('gallery-item'));
  const strip = galleryItems[0]?.closest('section') ?? galleryItems[0]?.parentElement;
  if (strip) {
    const gIo = new IntersectionObserver(([e]) => { if (e.isIntersecting) { gIo.disconnect(); galleryItems.forEach(load); } }, { rootMargin: '900px 0px' });
    gIo.observe(strip);
  }

  document.querySelectorAll<HTMLElement>('[data-logo]').forEach((li) => {
    const img = new Image();
    img.alt = li.textContent ?? '';
    img.onload = () => li.replaceChildren(img);
    // `npm run media` turns PNG/JPG logos into .webp; SVGs stay .svg
    img.onerror = () => { if (img.src.endsWith('.svg')) img.src = img.src.replace(/\.svg$/, '.webp'); else img.onerror = null; };
    img.src = li.dataset.logo!;
  });
}
