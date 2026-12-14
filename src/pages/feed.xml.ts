import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
const xml = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
export const GET: APIRoute = async ({ site }) => {
  const projects = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Kaviyarasan Ganesamoorthy · Research &amp; Engineering</title><link>${site}</link><description>Energy systems research, software, and engineering projects.</description>${projects.map((project) => `<item><title>${xml(project.data.title)}</title><link>${new URL(`/projects/${project.id}/`, site)}</link><guid>${new URL(`/projects/${project.id}/`, site)}</guid><description>${xml(project.data.description)}</description></item>`).join('')}</channel></rss>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
