import { defineMiddleware } from 'astro:middleware';

/**
 * Arabic pages (/ar/…): prefix root-relative links with /ar so every component can keep writing
 * plain "/work/" links. Files and assets (/media/, /_astro/, anything with an extension, feeds,
 * sitemaps) are left alone. The language switch writes "/~en/…" to force an English link.
 * Runs in dev and during the static build.
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const SKIP = /^\/(?:ar(?:\/|$)|blog\/|media\/|_astro\/|brand\/|@|src\/|node_modules\/|favicon|apple-touch|site\.webmanifest|sitemap|rss\.xml|llms|robots|og-)/;

const localize = (u: string) => {
  if (u.startsWith('/~en/')) return u.slice(4); // language switch → English page
  const path = u.split(/[?#]/)[0];
  if (SKIP.test(path) || /\.[a-z0-9]{2,5}$/i.test(path)) return u;
  return `/ar${u}`;
};

export const onRequest = defineMiddleware(async (ctx, next) => {
  const res = await next();
  const path = ctx.url.pathname.slice(base.length) || '/';
  if (!/^\/ar(\/|$)/.test(path)) return res;
  if (!(res.headers.get('content-type') || '').includes('text/html')) return res;
  const html = (await res.text())
    .replace(/\bhref="(\/(?!\/)[^"]*)"/g, (_, u) => `href="${localize(u)}"`);
  return new Response(html, { status: res.status, statusText: res.statusText, headers: res.headers });
});
