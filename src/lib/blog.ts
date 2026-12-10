import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Published posts, newest first. */
export const getPosts = async () =>
  (await getCollection('blog', ({ data }) => !data.draft)).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

export const readingMinutes = (post: Post) => Math.max(1, Math.round((post.body ?? '').split(/\s+/).filter(Boolean).length / 220));

export const wordCount = (post: Post) => (post.body ?? '').split(/\s+/).filter(Boolean).length;

export const formatDate = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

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

export type BlogTopic = (typeof blogTopics)[number];
export const topicOf = (category: string) => blogTopics.find((t) => t.key === category);
