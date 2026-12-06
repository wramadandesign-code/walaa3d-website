import type { APIRoute } from 'astro';
import { originOf } from '@/config/urls';
import { projects } from '@/data/projects';
import { gallery } from '@/data/gallery';

// Video + image sitemap (Google video/image extensions). Listed in robots.txt next to the
// page sitemap so every project video and every studio render can surface in Google
// Video and Image results. Data comes from projects.ts / gallery.ts — nothing to edit here.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const seconds = (iso: string) => {
  const m = iso.match(/PT(?:(\d+)M)?(?:(\d+)S)?/);
  return m ? (+(m[1] ?? 0)) * 60 + +(m[2] ?? 0) : 0;
};

export const GET: APIRoute = ({ site }) => {
  const origin = originOf(site!);
  const urls: string[] = [];

  for (const p of projects) {
    const videos = p.media
      .map((m) => {
        const title = `${p.title} — ${p.type}${m.label ? ` (${m.label})` : ''}`;
        return [
          '    <video:video>',
          `      <video:thumbnail_loc>${origin}/media/posters/${m.name}.jpg</video:thumbnail_loc>`,
          `      <video:title>${esc(title)}</video:title>`,
          `      <video:description>${esc(p.seoDescription)}</video:description>`,
          `      <video:content_loc>${origin}/media/video/${m.name}.mp4</video:content_loc>`,
          `      <video:duration>${seconds(m.duration)}</video:duration>`,
          `      <video:publication_date>${p.uploadDate ?? '2026-09-28'}</video:publication_date>`,
          '      <video:family_friendly>yes</video:family_friendly>',
          '    </video:video>',
        ].join('\n');
      })
      .join('\n');
    // Behind-the-design screens (Rhino / KeyShot / sketches) shown on the project page.
    const shots = (p.process ?? [])
      .map((s) => `    <image:image>\n      <image:loc>${origin}/media/process/${s.name}.webp</image:loc>\n    </image:image>`)
      .join('\n');
    urls.push(`  <url>\n    <loc>${origin}/work/${p.slug}/</loc>\n${videos}${shots ? '\n' + shots : ''}\n  </url>`);
  }

  // Studio renders live on the homepage carousel.
  const images = gallery
    .map((g) => `    <image:image>\n      <image:loc>${origin}/media/gallery/${g.slug}.webp</image:loc>\n    </image:image>`)
    .join('\n');
  urls.push(`  <url>\n    <loc>${origin}/</loc>\n${images}\n  </url>`);

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
