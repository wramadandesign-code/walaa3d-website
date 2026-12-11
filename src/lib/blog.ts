import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '@/i18n';

export type Post = CollectionEntry<'blog'>;

/** Published posts, newest first. The blog is English-only (Walaa's decision, Dec 2026): on Arabic pages this returns [] so blog sections hide. */
export const getPosts = async (lang: Lang = 'en'): Promise<Post[]> =>
  lang === 'ar' ? [] : (await getCollection('blog', ({ data }) => !data.draft)).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

export const readingMinutes = (post: Post) => Math.max(1, Math.round((post.body ?? '').split(/\s+/).filter(Boolean).length / 220));

export const wordCount = (post: Post) => (post.body ?? '').split(/\s+/).filter(Boolean).length;

export const formatDate = (d: Date, lang: Lang = 'en') => d.toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/**
 * Blog topics = post `category` values (allowed list also in scripts/validate-post.mjs).
 * Shown as the topic column on /blog/ and as /blog/topic/<slug>/ pages. Topics with no posts are hidden.
 */
export const blogTopics = [
  { key: 'Guides', slug: '3d-animation-guides', label: '3D Animation Guides', intro: 'How 3D product animation and visualization work, what they cost, and how to choose the right approach for your product.' },
  { key: 'Design', slug: 'industrial-design', label: 'Industrial Design', intro: 'Industrial design and product development explained by a designer: process, CAD, prototyping, materials and design for manufacturing.' },
  { key: 'Marketing', slug: 'product-marketing', label: 'Product Marketing', intro: 'Using 3D animation and renders to launch, advertise and sell products, from launch videos to social media and e-commerce.' },
  { key: 'Process', slug: 'process-workflow', label: 'Process & Workflow', intro: 'How a 3D product animation project runs: briefs, CAD preparation, reviews, revisions and delivery.' },
  { key: 'Industries', slug: 'industry-applications', label: 'Industry Applications', intro: 'How 3D product animation and visualization are used in robotics, medical devices, consumer electronics, appliances and industrial equipment.' },
] as const;

export type BlogTopic = { key: string; slug: string; label: string; intro: string };

const topicsAr: Record<string, { label: string; intro: string }> = {
  Guides: { label: 'أدلة الأنيميشن ثلاثي الأبعاد', intro: 'كيف يعمل أنيميشن المنتجات وتصوّرها ثلاثي الأبعاد، وكم يكلّف، وكيف تختار الأسلوب المناسب لمنتجك.' },
  Design: { label: 'التصميم الصناعي', intro: 'التصميم الصناعي وتطوير المنتجات بشرح مصممة: المراحل، CAD، النماذج الأولية، الخامات والتصميم للتصنيع.' },
  Marketing: { label: 'تسويق المنتجات', intro: 'استخدام الأنيميشن والصور ثلاثية الأبعاد لإطلاق المنتجات والإعلان عنها وبيعها، من فيديو الإطلاق إلى السوشيال ميديا والمتاجر الإلكترونية.' },
  Process: { label: 'طريقة العمل', intro: 'كيف يسير مشروع أنيميشن المنتج: الملخص، تجهيز ملفات CAD، المراجعات، التعديلات والتسليم.' },
  Industries: { label: 'تطبيقات القطاعات', intro: 'كيف يُستخدم أنيميشن وتصوّر المنتجات في الروبوتات والأجهزة الطبية والإلكترونيات والأجهزة المنزلية والمعدات الصناعية.' },
};
/** Topics with labels in the page language. */
export const topicsIn = (lang: Lang): BlogTopic[] => blogTopics.map((t) => (lang === 'ar' ? { ...t, ...topicsAr[t.key] } : { ...t }));
export const topicOf = (category: string, lang: Lang = 'en') => topicsIn(lang).find((t) => t.key === category);
