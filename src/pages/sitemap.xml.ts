// Page list for search engines. Add new public pages here.
const pages = ['/', '/designs/', '/custom-tees/', '/team-tees/', '/fremont-custom-t-shirts/', '/matching-family-shirts/', '/milpitas-team-shirts/', '/about/', '/aprons-totes/'];
export function GET({ site }: { site: URL }) {
  const urls = pages.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
