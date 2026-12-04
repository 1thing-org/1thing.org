import type { APIRoute } from 'astro';

const paths = ['/', '/our-work_tracker', '/our-work_victim_fund', '/our-work-speed-match-nyc', '/our-work_project_together', '/get-involved'];

export const GET: APIRoute = ({ site }) => {
  const urls = paths.map((p) => `<url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
