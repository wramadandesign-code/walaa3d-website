import { showPrices } from '@/data/pricing';
/**
 * Shared interface text in English and Arabic (Modern Standard Arabic).
 * Page-specific text lives next to each page/view; long data (projects, services…) in src/data/*.ar.ts.
 * Keep brand names (Walaa 3D, KeyShot, Rhino, SolidWorks, CAD) in Latin script.
 */
import type { Lang } from './index';

const en = {
  langName: 'English',
  otherLang: 'عربي',
  otherLangLabel: 'اقرأ الموقع بالعربية',
  skip: 'Skip to content',
  nav: { work: 'Work', services: 'Services', industries: 'Industries', pricing: showPrices ? 'Pricing' : 'Packages', process: 'Process', about: 'About', blog: 'Blog', home: 'Home', contact: 'Contact' },
  startProject: 'Start a Project',
  openMenu: 'Open menu',
  logoTagline: 'Product Animation',
  footer: {
    blurb: (person: string) => `Cinematic 3D product animation and product visualization for brands, startups and manufacturers — by ${person}.`,
    follow: 'Follow the work',
    services: 'Services',
    forAgencies: 'For agencies (white-label)',
    pricing: showPrices ? 'Pricing' : 'Packages',
    packages: showPrices ? 'Packages & prices' : 'All packages',
    calculator: showPrices ? 'Instant quote calculator' : 'Request a quote',
    work: 'Work',
    industries: 'Industries',
    studio: 'Studio',
    legal: 'Legal',
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    rights: 'All rights reserved.',
    servicesNav: 'Services and pricing',
    workNav: 'Selected work',
    studioNav: 'Studio and legal',
  },
  cta: { eyebrow: 'Start a project', title: 'Have a product you want to bring to life?', text: "Let's create something remarkable.", whatsapp: 'Chat on WhatsApp' },
  whatsappFab: 'Chat on WhatsApp',
  card: { view: 'View', read: 'Read', readArticle: 'Read article', minRead: 'min read', preview: 'preview' },
  faq: { eyebrow: 'FAQ', title: 'Frequently asked questions' },
  social: (person: string, net: string) => `${person} on ${net}`,
  askAI: { title: (brand: string) => `Ask AI about ${brand}`, ask: (tool: string, brand: string) => `Ask ${tool} about ${brand}` },
  promo: { label: 'End-of-year offer', until: 'until', hide: 'Hide offer', off: 'off' },
  blog: { topics: 'Topics', all: 'All articles', blogTopics: 'Blog topics', soon: 'New articles on this topic are coming soon.' },
  credit: { industrial: 'Industrial design', mechanical: 'Mechanical design' },
  dateLocale: 'en-GB',
};

type Dict = typeof en;

const ar: Dict = {
  langName: 'العربية',
  otherLang: 'English',
  otherLangLabel: 'Read this site in English',
  skip: 'انتقل إلى المحتوى',
  nav: { work: 'الأعمال', services: 'الخدمات', industries: 'القطاعات', pricing: showPrices ? 'الأسعار' : 'الباقات', process: 'طريقة العمل', about: 'من أنا', blog: 'المدونة', home: 'الرئيسية', contact: 'تواصل' },
  startProject: 'ابدأ مشروعك',
  openMenu: 'فتح القائمة',
  logoTagline: 'Product Animation',
  footer: {
    blurb: (person: string) => `أنيميشن ثلاثي الأبعاد سينمائي وتصوّر منتجات واقعي للعلامات التجارية والشركات الناشئة والمصنّعين — من ${person === 'Walaa Ramadan' ? 'ولاء رمضان' : person}.`,
    follow: 'تابع الأعمال',
    services: 'الخدمات',
    forAgencies: 'للوكالات (بدون علامتي)',
    pricing: showPrices ? 'الأسعار' : 'الباقات',
    packages: showPrices ? 'الباقات والأسعار' : 'كل الباقات',
    calculator: showPrices ? 'حاسبة السعر الفورية' : 'اطلب عرض سعر',
    work: 'الأعمال',
    industries: 'القطاعات',
    studio: 'الاستوديو',
    legal: 'قانوني',
    privacy: 'سياسة الخصوصية',
    terms: 'الشروط والأحكام',
    rights: 'جميع الحقوق محفوظة.',
    servicesNav: 'الخدمات والأسعار',
    workNav: 'أعمال مختارة',
    studioNav: 'الاستوديو والصفحات القانونية',
  },
  cta: { eyebrow: 'ابدأ مشروعك', title: 'لديك منتج تريد أن تراه ينبض بالحياة؟', text: 'لنصنع معًا شيئًا استثنائيًا.', whatsapp: 'تواصل عبر واتساب' },
  whatsappFab: 'تواصل عبر واتساب',
  card: { view: 'عرض', read: 'اقرأ', readArticle: 'اقرأ المقال', minRead: 'دقائق قراءة', preview: 'معاينة' },
  faq: { eyebrow: 'أسئلة شائعة', title: 'الأسئلة الشائعة' },
  social: (_person: string, net: string) => `ولاء رمضان على ${net}`,
  askAI: { title: () => 'اسأل الذكاء الاصطناعي عن Walaa 3D', ask: (tool: string) => `اسأل ${tool} عن Walaa 3D` },
  promo: { label: 'عرض نهاية العام', until: 'حتى', hide: 'إخفاء العرض', off: 'خصم' },
  blog: { topics: 'الموضوعات', all: 'كل المقالات', blogTopics: 'موضوعات المدونة', soon: 'مقالات جديدة في هذا الموضوع قريبًا.' },
  credit: { industrial: 'تصميم صناعي', mechanical: 'تصميم ميكانيكي' },
  dateLocale: 'ar-EG-u-nu-latn',
};

export const ui = (lang: Lang): Dict => (lang === 'ar' ? ar : en);

/** Arabic display names for brand/person where a translation reads better in running text. */
export const personName = (lang: Lang) => (lang === 'ar' ? 'ولاء رمضان' : 'Walaa Ramadan');
