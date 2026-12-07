import type { MetadataRoute } from 'next';

const BASE = 'https://pingrab.click';

// Honest, stable per-route last-modified dates (YYYY-MM-DD). Bump a page's
// date only when its content actually changes — do NOT use `new Date()`, which
// stamps the build time and makes every page look freshly edited on each deploy
// (Google learns to ignore lastmod when it cries wolf).
const PAGES: { path: string; lastmod: string; priority: number }[] = [
  { path: '', lastmod: '2026-12-07', priority: 1 },
  { path: '/video-downloader', lastmod: '2026-12-07', priority: 0.8 },
  { path: '/image-downloader', lastmod: '2026-12-07', priority: 0.8 },
  { path: '/gif-downloader', lastmod: '2026-12-07', priority: 0.8 },
  { path: '/pinterest-idea-pin-downloader', lastmod: '2026-12-07', priority: 0.8 },
  { path: '/chrome-extension', lastmod: '2026-12-07', priority: 0.6 },
  { path: '/how-to-download-pinterest-videos-on-iphone', lastmod: '2026-12-07', priority: 0.7 },
  { path: '/how-to-download-pinterest-videos-on-android', lastmod: '2026-12-07', priority: 0.7 },
  { path: '/how-to-download-pinterest-videos-on-pc', lastmod: '2026-12-07', priority: 0.7 },
  { path: '/pinterest-download-not-working', lastmod: '2026-12-07', priority: 0.6 },
  { path: '/is-it-legal-to-download-from-pinterest', lastmod: '2026-12-07', priority: 0.6 },
  { path: '/about', lastmod: '2026-12-07', priority: 0.4 },
  { path: '/contact', lastmod: '2026-12-07', priority: 0.4 },
  { path: '/privacy', lastmod: '2026-12-07', priority: 0.2 },
  { path: '/terms', lastmod: '2026-12-07', priority: 0.2 },
  { path: '/dmca', lastmod: '2026-12-07', priority: 0.2 },
  { path: '/disclaimer', lastmod: '2026-12-07', priority: 0.2 }
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path, lastmod, priority }) => ({
    url: `${BASE}${path}`,
    lastModified: lastmod,
    changeFrequency: 'weekly',
    priority
  }));
}
