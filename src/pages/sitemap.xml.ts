/**
 * /sitemap.xml — one sitemap with every public page, built from the same data that builds the pages,
 * so a new service, topic, city page or journal post is listed automatically on the next build.
 * Includes image entries (Google Images) and video entries for the client reels (Google Videos).
 */
import type { APIRoute } from 'astro';
import { getSite, hasMedia } from '../lib/content';
import { topics } from '../content/topics';
import { cities } from '../content/cities';
import { localServices } from '../content/localServices';
import { notes } from '../content/notes';
import { showcase, reels, gallery, team } from '../content/extra';

const ORIGIN = 'https://vsmgrowth.com';
const TODAY = new Date().toISOString().slice(0, 10);
const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const abs = (p: string) => ORIGIN + p;
const mediaUrl = (f: string) => abs('/media/' + f);

interface Img { loc: string; title?: string }
interface Vid { file: string; title: string; description: string }
interface Entry { path: string; priority: number; changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly'; lastmod?: string; images?: Img[]; videos?: Vid[] }

export const GET: APIRoute = async () => {
  const site = await getSite();

  // every reel on the site, once, with an honest title and description
  const seen = new Set<string>();
  const videos: Vid[] = [];
  for (const c of showcase) {
    if (!hasMedia(c.reel) || seen.has(c.reel)) continue;
    seen.add(c.reel);
    videos.push({ file: c.reel, title: `${c.client} reel by VSM Marketing`, description: `${c.did.join(' and ')} for ${c.client}, ${c.sector.toLowerCase()} in ${c.city}. Shot, edited and posted by VSM Marketing.` });
  }
  for (const r of reels) {
    if (!hasMedia(r.file) || seen.has(r.file)) continue;
    seen.add(r.file);
    videos.push({ file: r.file, title: `${r.client}: ${r.tag}`, description: `${r.tag} reel for ${r.client}, made by VSM Marketing's in-house video team.` });
  }
  const workVideos = videos.filter((v) => showcase.some((c) => c.reel === v.file));

  const teamImgs: Img[] = [
    ...(hasMedia('team/founders.webp') ? [{ loc: mediaUrl('team/founders.webp'), title: 'Vishant Malik and Sushant Malik, co-founders of VSM Marketing' }] : []),
    ...team.filter((m) => 'photo' in m && m.photo && hasMedia(m.photo)).map((m) => ({ loc: mediaUrl((m as { photo: string }).photo), title: `${m.name}, ${m.role}, VSM Marketing` })),
  ];
  const officeImgs: Img[] = gallery.filter((g) => hasMedia(g.file)).map((g) => ({ loc: mediaUrl(g.file), title: g.alt }));

  const entries: Entry[] = [
    { path: '/', priority: 1, changefreq: 'weekly', images: [{ loc: abs('/og-image.jpg'), title: 'VSM Marketing, digital marketing agency in Meerut & Noida' }, ...teamImgs], videos },
    { path: '/services/', priority: 0.9, changefreq: 'monthly' },
    ...site.services.map((s): Entry => ({ path: `/services/${s.slug}/`, priority: 0.9, changefreq: 'monthly' })),
    ...site.services.flatMap((s) => (topics[s.slug] ?? []).map((t): Entry => ({ path: `/services/${s.slug}/${t.slug}/`, priority: 0.8, changefreq: 'monthly' }))),
    ...cities.map((c): Entry => ({ path: `/${c.slug}/`, priority: 0.9, changefreq: 'monthly' })),
    ...localServices.map((l): Entry => ({ path: `/${l.slug}/`, priority: 0.9, changefreq: 'monthly' })),
    { path: '/work/', priority: 0.8, changefreq: 'weekly', videos: workVideos },
    { path: '/studio/', priority: 0.8, changefreq: 'monthly', images: [...teamImgs, ...officeImgs] },
    { path: '/contact/', priority: 0.8, changefreq: 'yearly' },
    { path: '/journal/', priority: 0.7, changefreq: 'weekly', lastmod: notes.map((n) => n.date).sort().at(-1) },
    ...notes.map((n): Entry => ({ path: `/journal/${n.slug}/`, priority: 0.6, changefreq: 'yearly', lastmod: n.date })),
    { path: '/privacy-policy/', priority: 0.3, changefreq: 'yearly', lastmod: '2026-11-21' },
    { path: '/refund-policy/', priority: 0.3, changefreq: 'yearly', lastmod: '2026-11-21' },
    { path: '/terms/', priority: 0.3, changefreq: 'yearly', lastmod: '2026-11-21' },
  ];

  const url = (e: Entry) => [
    '  <url>',
    `    <loc>${abs(e.path)}</loc>`,
    `    <lastmod>${e.lastmod ?? TODAY}</lastmod>`,
    `    <changefreq>${e.changefreq}</changefreq>`,
    `    <priority>${e.priority.toFixed(1)}</priority>`,
    ...(e.images ?? []).map((i) => `    <image:image><image:loc>${esc(i.loc)}</image:loc>${i.title ? `<image:title>${esc(i.title)}</image:title>` : ''}</image:image>`),
    ...(e.videos ?? []).map((v) => [
      '    <video:video>',
      `      <video:thumbnail_loc>${mediaUrl(v.file.replace(/\.mp4$/, '.webp'))}</video:thumbnail_loc>`,
      `      <video:title>${esc(v.title)}</video:title>`,
      `      <video:description>${esc(v.description)}</video:description>`,
      `      <video:content_loc>${mediaUrl(v.file)}</video:content_loc>`,
      `      <video:duration>15</video:duration>`,
      `      <video:publication_date>2026-12-03</video:publication_date>`,
      '      <video:family_friendly>yes</video:family_friendly>',
      '      <video:uploader info="https://vsmgrowth.com/studio/">VSM Marketing</video:uploader>',
      '    </video:video>',
    ].join('\n')),
    '  </url>',
  ].join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${entries.map(url).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
