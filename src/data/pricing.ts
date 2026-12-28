import type { Lang } from '@/i18n';
import { tabsAr, addOnsAr, pricingFaqsAr, packageFaqsAr, calcWordsAr, promoAr } from './pricing.ar';

/**
 * Pricing — single source of truth for the /pricing/ page (package cards, add-ons)
 * and the instant-quote calculator. All prices in USD. Edit numbers here only.
 */

/**
 * MASTER SWITCH — false = no price, discount or calculator anywhere on the site (Walaa's request, 28 Dec 2026,
 * until they ask to make prices public again). /pricing/ then lists the packages without numbers and /quote/ asks
 * visitors to request a quote. Set to true to bring everything back; the numbers below stay as they are.
 */
export const showPrices: boolean = false;

export interface PricePackage {
  name: string;
  for: string;
  /** number = "Starting from $X"; string = shown as-is (e.g. "Custom") */
  price: number | string;
  meta: string;
  features: string[];
  popular?: boolean;
  cta?: string;
}

export interface PriceTab {
  key: 'animation' | 'visualization' | 'design';
  label: string;
  serviceSlug: string;
  packages: PricePackage[];
}

export const pricingTabs: PriceTab[] = [
  {
    key: 'animation',
    label: '3D Product Animation',
    serviceSlug: '3d-product-animation',
    packages: [
      {
        name: 'Product Reveal',
        for: 'A short, polished clip for social media, ads and product pages.',
        price: 900,
        meta: 'Up to 15 seconds · 10–14 days',
        features: ['1 product, 3–4 shots', 'Studio lighting & clean backdrop', 'Licensed music track', 'Full HD 1080p, one format (16:9 or 9:16)', '2 revision rounds'],
      },
      {
        name: 'Feature Animation',
        for: 'Show how your product works: product motion, features, exploded views, key details.',
        price: 1800,
        meta: 'Up to 30 seconds · 2–3 weeks',
        features: ['6–8 shots incl. exploded view or feature callouts', 'Custom environment & materials', 'Music + sound design', '4K master + 16:9 and 9:16 versions', '3 revision rounds'],
        popular: true,
      },
      {
        name: 'Cinematic Commercial',
        for: 'A full launch film for complex products, robots and machinery.',
        price: 3500,
        meta: 'Up to 60 seconds · 3–5 weeks',
        features: ['Storyboard & creative concept', 'Mechanism / internal animation', 'Multiple scenes & environments', '4K, 3 aspect ratios + 15s cut-down', '4 revision rounds'],
      },
    ],
  },
  {
    key: 'visualization',
    label: 'Product Visualization',
    serviceSlug: 'product-visualization',
    packages: [
      {
        name: 'E-commerce Pack',
        for: 'Clean, consistent images for your store, Amazon or catalog.',
        price: 250,
        meta: '3 renders · 10–14 days',
        features: ['3 angles on white or solid background', 'Photoreal materials & lighting', 'Up to 4K resolution', '2 revision rounds'],
      },
      {
        name: 'Marketing Pack',
        for: 'Hero images and lifestyle scenes for websites, ads and launches.',
        price: 600,
        meta: '6 renders · 10–14 days',
        features: ['4 studio shots + 2 styled scenes', 'Close-up detail shots', 'Up to 4K, web & print ready', '3 revision rounds'],
        popular: true,
      },
      {
        name: 'Launch Pack',
        for: 'A complete visual kit for a new product launch.',
        price: 1200,
        meta: '10 renders + 360° spin · 2–3 weeks',
        features: ['10 renders incl. lifestyle & exploded view', '360° turntable video', 'Colour / finish variations', '4 revision rounds'],
      },
    ],
  },
  {
    key: 'design',
    label: 'Product & Industrial Design',
    serviceSlug: 'product-industrial-design',
    packages: [
      {
        name: '3D / CAD Modeling',
        for: 'Turn sketches, photos or drawings into an accurate 3D model.',
        price: 200,
        meta: 'Per product · 10–14 days',
        features: ['Model from sketches, photos or 2D drawings', 'STEP / STL / OBJ files', 'Ready for rendering or prototyping', '2 revision rounds'],
      },
      {
        name: 'Concept / Industrial Design',
        for: 'Explore the look and form of a new product before engineering.',
        price: 900,
        meta: '2–3 weeks',
        features: ['Research & design brief', '3 concept directions', 'Refined 3D model of chosen concept', 'Presentation renders'],
        popular: true,
      },
      {
        name: 'Full Product Development',
        for: 'From idea to manufacturing-ready design files.',
        price: 'Custom',
        meta: 'Scoped per project',
        features: ['Concept to detailed CAD', 'Design for manufacturing (DFM)', 'Prototype support', 'Launch visuals & animation'],
        cta: 'Request a quote',
      },
    ],
  },
];

/**
 * Time-limited offer. Shown on the pricing cards (sale price + struck-through regular price),
 * in the quote calculator (as a discount line), and as a small badge on every page.
 * `ends` is the last day of the offer (inclusive, Cairo time). After that date the site hides it
 * in the browser straight away, and the next build drops it entirely. Set to null to switch off.
 */
export const promo: { label: string; percent: number; ends: string; endsText: string } | null = {
  label: 'End-of-year offer',
  percent: 40,
  ends: '2026-12-31',
  endsText: '31 December 2026',
};
/** Offer end as a timestamp (end of the `ends` day, Cairo = UTC+2). */
export const promoEndsAt = promo ? Date.parse(`${promo.ends}T23:59:59+02:00`) : 0;
/** Is the offer on at build time? */
export const promoActive = showPrices && !!promo && Date.now() <= promoEndsAt;
/** Sale price, rounded to the nearest $10. */
export const salePrice = (n: number) => (promo ? Math.round((n * (1 - promo.percent / 100)) / 10) * 10 : n);

/** URL-safe id for a package, used in /contact/?package=<id> links from the pricing cards. */
export const packageId = (name: string) => name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const addOns: { label: string; price: string }[] = [
  { label: '3D modeling from scratch (no CAD file provided)', price: 'from $200' },
  { label: 'Extra aspect ratio / social cut-down', price: '$100' },
  { label: 'Professional voice-over', price: 'from $150' },
  { label: 'Extra revision round', price: '$100' },
  { label: 'Extra render', price: '$60' },
];

/** Calculator rates (read by QuoteCalculator.astro at build time and passed to its script). */
export const calcPrices = {
  anim: { 15: 900, 30: 1800, 45: 2600, 60: 3500 } as Record<string, number>, // base price per length
  animTime: { 15: '10–14 days', 30: '2–3 weeks', 45: '3–4 weeks', 60: '3–5 weeks' } as Record<string, string>,
  cxMult: { 1: 1.0, 2: 1.2, 3: 1.4 } as Record<string, number>, // complexity multiplier
  cxName: { 1: 'Simple', 2: 'Medium', 3: 'Complex' } as Record<string, string>,
  modeling: { 1: 200, 2: 350, 3: 500 } as Record<string, number>, // per product, if no CAD file
  extraProduct: 0.3, // animation: share of base price per extra product
  studio: 80,
  scene: 150,
  vizMin: 250,
  vizDiscountAt: 10,
  vizDiscount: 0.1,
  spin: 250,
  variation: 50,
  voice: 150,
  cut: 100,
  revision: 100,
  cad: 200,
  concept: 900,
  bundleDiscount: 0, // e.g. 0.10 = 10% off when a client books 2+ services (0 = off)
};

export const pricingFaqs = [
  {
    q: 'Are these prices fixed?',
    a: 'They are starting prices for the most common projects. Every product is different, so after you send your brief and files I confirm a fixed quote within 24–48 hours — the price you approve is the price you pay.',
  },
  {
    q: 'Do I need to pay a deposit?',
    a: 'No. There is no upfront payment or deposit: you pay only when you are happy with the result.',
  },
  {
    q: 'Is 3D modeling included?',
    a: 'If you have a CAD or 3D file (STEP, STL, OBJ…), preparing it is included. Without a file, 3D modeling from sketches, photos or drawings starts at $200 per product, depending on complexity.',
  },
  {
    q: 'What makes a project cost more?',
    a: 'Product complexity, video length, number of shots, extra formats and tight deadlines. A robot or medical device with many moving parts takes more modeling, rigging and render time than a simple bottle or speaker.',
  },
  {
    q: 'Can I combine animation and renders?',
    a: 'Yes. The same 3D model is reused across services, so you never pay for modeling twice — choose several services in the calculator to see the combined estimate.',
  },
];

/** Pricing-page FAQ while prices are hidden (no numbers, no calculator). */
export const packageFaqs = [
  { q: 'How do I get a price?', a: 'Send your brief and any files through the project form, WhatsApp or email. I confirm a fixed quote within 24–48 hours — the price you approve is the price you pay.' },
  pricingFaqs[1],
  { q: 'Is 3D modeling included?', a: 'If you have a CAD or 3D file (STEP, STL, OBJ…), preparing it is included. Without a file, I can model your product from sketches, photos or drawings and include it in your quote.' },
  pricingFaqs[3],
  { q: 'Can I combine animation and renders?', a: 'Yes. The same 3D model is reused across services, so you never pay for modeling twice. Tell me everything you need and I will quote it together.' },
];

/** Words in the page language (numbers always from above). Arabic text in pricing.ar.ts. */
export const pricingTabsIn = (lang: Lang): PriceTab[] =>
  lang === 'ar'
    ? pricingTabs.map((t) => ({ ...t, label: tabsAr[t.key].label, packages: t.packages.map((p, i) => ({ ...p, ...tabsAr[t.key].packages[i] })) }))
    : pricingTabs;
export const addOnsIn = (lang: Lang) => (lang === 'ar' ? addOnsAr : addOns);
export const pricingFaqsIn = (lang: Lang) => (showPrices ? (lang === 'ar' ? pricingFaqsAr : pricingFaqs) : lang === 'ar' ? packageFaqsAr : packageFaqs);
export const calcPricesIn = (lang: Lang) => (lang === 'ar' ? { ...calcPrices, ...calcWordsAr } : calcPrices);
export const promoIn = (lang: Lang) => (promo && lang === 'ar' ? { ...promo, ...promoAr } : promo);
