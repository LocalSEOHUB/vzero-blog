// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Deployed via v0.app -> Vercel, connected to LocalSEOHUB/vzero-blog on
// GitHub. src/lib/url.ts mediates every internal link, so the site can move under a
// sub-path (or a different domain) later by changing `site`/`base` here alone.
//
// `site` below is a placeholder following this project family's naming convention
// (brand-word.host-tld) — this project isn't actually deployed to Vercel today.
// Correct it once/if a real Vercel project exists for LocalSEOHUB/vzero-blog.
export default defineConfig({
  site: 'https://localseohub.vercel.app',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // /search/ is a client-side tool, not content, and is marked noindex.
      filter: (page) => !page.endsWith('/search/'),
    }),
  ],
  image: {
    // Remote featured images (a pasted stock-photo URL, say) are downloaded at
    // build time, resized and served from this origin — so they get the same
    // treatment as local uploads and cost the reader no third-party request.
    remotePatterns: [{ protocol: 'https' }],
  },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: true,
    },
  },
});
