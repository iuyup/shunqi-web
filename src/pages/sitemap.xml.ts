import type { APIRoute } from 'astro';
import { catalogItems } from '@/data/vehicles';
import { newsArticles } from '@/data/news';

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() ?? 'https://shunqiqiche.com').replace(/\/$/, '');
  const today = new Date().toISOString().split('T')[0];

  const staticPaths = [
    { path: '/', priority: '1.0' },
    { path: '/about/', priority: '0.8' },
    { path: '/products/', priority: '0.9' },
    { path: '/news/', priority: '0.8' },
    { path: '/contact/', priority: '0.9' },
    ...catalogItems.map((item) => ({ path: `/products/${item.slug}/`, priority: '0.8' })),
    ...newsArticles.map((post) => ({ path: `/news/${post.slug}/`, priority: '0.7' })),
  ];

  const urls = staticPaths
    .map(
      ({ path, priority }) =>
        `  <url>\n    <loc>${base}${path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
