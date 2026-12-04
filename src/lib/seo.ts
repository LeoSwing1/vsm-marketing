/**
 * Meta description that ends on a full sentence and fits Google's ~158 characters:
 * the longest combination of the text's opening sentences plus one of the location tails.
 */
export function fitDescription(text: string, tails: string[], max = 158): string {
  const sentences = text.replace(/\.{2,}/g, '.').match(/[^.!?]+[.!?]+/g)?.map((x) => x.trim()) ?? [text.trim()];
  let best = '';
  for (let n = 1; n <= sentences.length; n++) {
    const lead = sentences.slice(0, n).join(' ');
    for (const tail of ['', ...tails]) {
      const d = (lead + (tail ? ' ' + tail : '')).trim();
      // prefer descriptions that carry a location tail; among those, the longest that fits
      const score = (tail ? 1000 : 0) + d.length;
      const bestScore = (best && tails.some((t) => best.endsWith(t)) ? 1000 : 0) + best.length;
      if (d.length <= max && score > bestScore) best = d;
    }
  }
  return best || sentences[0];
}
