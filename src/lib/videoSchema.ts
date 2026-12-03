/** schema.org VideoObject list for the client reels, so Google can show them as video results. */
import { showcase, reels } from '../content/extra';
import { hasMedia } from './content';

const ORIGIN = 'https://vsmgrowth.com';
const url = (f: string) => `${ORIGIN}/media/${f}`;

export function reelVideos(onlyShowcase = false) {
  const seen = new Set<string>();
  const items: { file: string; name: string; description: string }[] = [];
  for (const c of showcase) if (hasMedia(c.reel) && !seen.has(c.reel)) { seen.add(c.reel); items.push({ file: c.reel, name: `${c.client} reel by VSM Marketing`, description: `${c.did.join(' and ')} for ${c.client}, ${c.sector.toLowerCase()} in ${c.city}. Shot, edited and posted by VSM Marketing.` }); }
  if (!onlyShowcase) for (const r of reels) if (hasMedia(r.file) && !seen.has(r.file)) { seen.add(r.file); items.push({ file: r.file, name: `${r.client}: ${r.tag}`, description: `${r.tag} reel for ${r.client}, made by VSM Marketing's in-house video team.` }); }
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Reels made by VSM Marketing',
    itemListElement: items.map((v, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'VideoObject',
        name: v.name,
        description: v.description,
        thumbnailUrl: url(v.file.replace(/\.mp4$/, '.webp')),
        contentUrl: url(v.file),
        uploadDate: '2026-12-03T00:00:00+05:30',
        duration: 'PT15S',
        publisher: { '@id': `${ORIGIN}/#org` },
      },
    })),
  };
}
