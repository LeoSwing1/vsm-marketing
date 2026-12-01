/**
 * Media slots. Drop files into /public/media with the names set in src/content/site.ts:
 *   <figure class="media" data-src="media/pushpdeep-1.mp4">  -> muted looping video
 *   <figure class="media" data-src="media/team.jpg">         -> image
 *   <li data-logo="media/logos/taruvan.svg">Taruvan</li>     -> logo replaces the name once it loads
 * A missing file keeps the designed poster / text, so the layout never breaks.
 */
/** Visitors on data saver or a slow connection get photos only: no reels are downloaded for them. */
export const lite = (): boolean => {
  const c = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return !!c?.saveData || /(^|-)2g|3g/.test(c?.effectiveType ?? '') || matchMedia('(prefers-reduced-motion: reduce)').matches;
};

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
      Object.assign(node, { muted: true, loop: true, playsInline: true, preload: 'none' });
      if (el.dataset.poster) node.poster = el.dataset.poster;
      // plays only while on screen, so off-screen reels never use bandwidth or battery
      new IntersectionObserver(([e]) => { if (e.isIntersecting) node.play().catch(() => {}); else node.pause(); }, { threshold: 0.4 }).observe(el);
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
  // data-play="view" (homepage reels): each reel starts when it is at least half on screen and pauses when it
  // leaves. Downloads run one at a time, so the first reel starts fast and the rest follow without a bandwidth spike.
  let chain: Promise<void> = Promise.resolve();
  const queue = (el: HTMLElement) => {
    chain = chain.then(() => new Promise<void>((done) => {
      load(el);
      const v = el.querySelector('video');
      if (!v) return done();
      const next = () => done();
      v.addEventListener('canplaythrough', next, { once: true });
      v.addEventListener('error', next, { once: true });
      setTimeout(next, 4000); // never let one slow file block the others
      v.preload = 'auto';
    }));
  };
  const viewIo = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { viewIo.unobserve(e.target); queue(e.target as HTMLElement); }
  }), { threshold: 0.5 });
  slots.filter((s) => s.dataset.play === 'view').forEach((s) => { if (!lite()) viewIo.observe(s); });
  slots.filter((s) => !s.dataset.play).forEach((s) => (s.classList.contains('gallery-item') ? load(s) : io.observe(s)));

  document.querySelectorAll<HTMLElement>('[data-logo]').forEach((li) => {
    const img = new Image();
    img.alt = li.textContent ?? '';
    img.onload = () => li.replaceChildren(img);
    // `npm run media` turns PNG/JPG logos into .webp; SVGs stay .svg
    img.onerror = () => { if (img.src.endsWith('.svg')) img.src = img.src.replace(/\.svg$/, '.webp'); else img.onerror = null; };
    img.src = li.dataset.logo!;
  });
}
