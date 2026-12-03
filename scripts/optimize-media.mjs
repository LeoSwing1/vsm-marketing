#!/usr/bin/env node
/**
 * Keeps the site light: drop originals into media-raw/ (any size, any format) and run `npm run media`.
 *   photos  → WebP, long edge 2000px, quality 86; small sources (< 900px wide, e.g. screenshots) are upscaled 2×
 *             with Lanczos + light sharpening so they stay crisp on retina screens   (~80–350 KB each)
 *   videos  → MP4 H.264 (high quality: CRF 21, slow preset, ≤2.5 Mbps), 720×1280, first 15 s, no audio, fast-start  (~2.5–4.5 MB each)
 *             + a WebP poster from the first second
 *   SVG     → copied as is
 * Output goes to public/media/ keeping sub-folders (e.g. media-raw/logos/x.png → public/media/logos/x.webp).
 * Needs ffmpeg on PATH (macOS: brew install ffmpeg · Windows: winget install ffmpeg).
 */
import { execFileSync } from 'node:child_process';
import { readdirSync, statSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { join, extname, basename, relative, dirname } from 'node:path';

/** Reels whose opening is black or blurry: where the 15 s clip starts and which second becomes the poster. */
const CUTS = {
  'chicago-pizza-reel': { start: 10, poster: 3 },
  'chicago-pizza-reel-2': { start: 0, poster: 0.5 },
  'detailing-mafia-reel-2': { start: 0, poster: 3 },
  'rkgit-reel': { start: 1, poster: 2 },
  'rkgit-reel-2': { start: 1, poster: 3 },
};
const SRC = 'media-raw', OUT = 'public/media';
if (!existsSync(SRC)) { console.log(`Put originals in ./${SRC}/ first.`); process.exit(0); }
try { execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' }); } catch { console.error('ffmpeg not found. Install it, then run again.'); process.exit(1); }

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const kb = (p) => `${Math.round(statSync(p).size / 1024)} KB`;
const ff = (args) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: 'inherit' });

for (const file of walk(SRC)) {
  const ext = extname(file).toLowerCase(), rel = relative(SRC, dirname(file)), name = basename(file, extname(file)).toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const dir = join(OUT, rel); mkdirSync(dir, { recursive: true });
  if (ext === '.svg') { const o = join(dir, `${name}.svg`); copyFileSync(file, o); console.log(`svg   ${o}  ${kb(o)}`); continue; }
  if (['.jpg', '.jpeg', '.png', '.webp', '.heic', '.avif'].includes(ext)) {
    const o = join(dir, `${name}.webp`), logo = rel.startsWith('logos');
    const w = Number(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width', '-of', 'csv=p=0', file]).toString().trim()) || 0;
    const vf = logo ? "scale='min(600,iw)':-2"
      : w && w < 900 ? 'scale=iw*2:-2:flags=lanczos,unsharp=5:5:0.7:5:5:0'
      : "scale='min(2000,iw)':-2:flags=lanczos";
    ff(['-i', file, '-vf', vf, '-c:v', 'libwebp', '-quality', logo ? '90' : '86', '-compression_level', '6', '-frames:v', '1', o]);
    console.log(`photo ${o}  ${kb(file)} → ${kb(o)}`); continue;
  }
  if (['.mp4', '.mov', '.m4v', '.webm'].includes(ext)) {
    const o = join(dir, `${name}.mp4`), poster = join(dir, `${name}.webp`);
    const cut = CUTS[name] ?? { start: 0, poster: 1 };
    ff(['-ss', String(cut.start), '-i', file, '-t', '15', '-an', '-vf', "scale='min(720,iw)':-2:flags=lanczos,fps=30", '-c:v', 'libx264', '-preset', 'slow', '-crf', '21', '-maxrate', '2500k', '-bufsize', '5000k', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', o]);
    // if the source was already smaller (a light 720p H.264), keep its pixels untouched: just drop audio + fast-start
    if (statSync(o).size > statSync(file).size) {
      const codec = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=codec_name', '-of', 'csv=p=0', file]).toString().trim();
      if (codec === 'h264') ff(['-ss', String(cut.start), '-i', file, '-t', '15', '-an', '-c:v', 'copy', '-movflags', '+faststart', o]);
    }
    ff(['-ss', String(cut.poster), '-i', o, '-frames:v', '1', '-vf', "scale='min(720,iw)':-2", '-c:v', 'libwebp', '-quality', '82', poster]);
    console.log(`video ${o}  ${kb(file)} → ${kb(o)} (+ poster ${kb(poster)})`); continue;
  }
  console.log(`skip  ${file}`);
}
