/**
 * Client testimonials — REAL quotes only, with the client's permission. Never invent or edit their meaning.
 * Client names are not published by default: use a role + industry + country (e.g. "Marketing Manager, robotics company, USA").
 * The Testimonials section (homepage + About) stays hidden while this list is empty.
 */
export interface Testimonial { quote: string; role: string; project?: string /* project slug, optional */ }
export const testimonials: Testimonial[] = [];
