import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Pages are prerendered either way. On Vercel (VERCEL=1 during the build) the adapter is added and
// POST /api/lead and /api/chat run as Vercel Functions; on Cloudflare Pages the same handler runs from /functions.
const onVercel = !!process.env.VERCEL;
const leadApi = {
  name: 'vsm-lead-api',
  hooks: { 'astro:config:setup': ({ injectRoute }) => { if (onVercel) { injectRoute({ pattern: '/api/lead', entrypoint: './src/server/lead-route.ts', prerender: false }); injectRoute({ pattern: '/api/chat', entrypoint: './src/server/chat-route.ts', prerender: false }); } } },
};

export default defineConfig({
  site: 'https://vsmgrowth.com',
  trailingSlash: 'always',
  output: 'static',
  // fetch the next page as soon as a link is hovered (or tapped on touch), so clicks feel instant
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  adapter: onVercel ? vercel() : undefined,
  build: { format: 'directory', inlineStylesheets: 'auto' },
  // sitemap: src/pages/sitemap.xml.ts (pages + images + reels in one file)
  integrations: [leadApi],
  vite: { assetsInclude: ['**/*.glsl', '**/*.frag', '**/*.vert'] },
});
