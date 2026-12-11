/**
 * Languages. English lives at the root (/work/), Arabic under /ar/ (/ar/work/), same slugs.
 * - getLang(url)      → 'en' | 'ar' for the current page
 * - switchPath(url)   → the same page in the other language (for the EN / عربي switch + hreflang)
 * Root-relative links in Arabic pages are prefixed with /ar automatically by src/middleware.ts,
 * so components keep writing plain "/work/" links.
 */
export type Lang = 'en' | 'ar';
export const LANGS: Lang[] = ['en', 'ar'];

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** pathname without the deploy base, e.g. "/ar/work/" */
export const pagePath = (url: URL) => url.pathname.slice(base.length) || '/';

export const getLang = (url: URL): Lang => (/^\/ar(\/|$)/.test(pagePath(url)) ? 'ar' : 'en');

/** Path of this page in `lang` (root-relative, without base). */
export const pathIn = (url: URL, lang: Lang) => {
  const p = pagePath(url).replace(/^\/ar(?=\/|$)/, '') || '/';
  return lang === 'ar' ? (p === '/' ? '/ar/' : `/ar${p}`) : p;
};

export const dirOf = (lang: Lang) => (lang === 'ar' ? 'rtl' : 'ltr');

/** Pick the value for the current language from an { en, ar } pair. */
export const pick = <T>(lang: Lang, v: { en: T; ar: T }): T => v[lang];
