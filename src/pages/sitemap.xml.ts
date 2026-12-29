import type { APIRoute } from 'astro';

// Public pages meant for search. Leave out unlisted pages (/partners/, /share/), the private
// assessment link, the study privacy notice and /thank-you/. Add new public pages here.
const paths = [
  '/',
  '/bend/',
  '/remodel/',
  '/work/',
  '/gallery/',
  '/approach/',
  '/idea-to-reality/',
  '/about/',
  '/contact/',
  '/book/',
  '/study/',
];

export const GET: APIRoute = ({ site }) => {
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site)}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
