import type { Lang } from '@/i18n';
import { projectsAr } from './projects.ar';

/**
 * Portfolio projects. Client brand names are intentionally NOT used (no public permission).
 * Media lives in /public/media — see CLAUDE.md "Media pipeline" for how to add or replace videos.
 */
export type Aspect = 'landscape' | 'portrait' | 'cinema';

export interface ProjectMedia {
  /** file base name in /public/media (video/<name>.mp4, video/<name>-loop.{mp4,webm}, posters/<name>.{webp,jpg}) */
  name: string;
  aspect: Aspect;
  width: number;
  height: number;
  /** ISO 8601 duration for VideoObject schema */
  duration: string;
  label?: string;
}

export interface Project {
  slug: string;
  number: string;
  title: string;
  type: string; // shown on cards, e.g. "Product Commercial"
  industry: string;
  service: 'animation' | 'visualization' | 'design';
  summary: string;
  seoTitle: string;
  seoDescription: string;
  challenge: string;
  approach: string;
  result: string;
  deliverables: string[];
  formats: string[];
  media: ProjectMedia[];
  /** date the videos were first published on the site (VideoObject uploadDate / video sitemap) */
  uploadDate?: string;
  /** the studio also did the industrial design of the product (not only the animation) */
  industrialDesign?: boolean;
  /** the studio also did the mechanical design of the product (not only the visuals) */
  mechanicalDesign?: boolean;
  /** behind-the-scenes screens from Walaa's own design files (public/media/process/<name>.webp) */
  process?: { name: string; width: number; height: number; caption: string }[];
  /** optional intro text for the "Behind the design" section (otherwise chosen from the captions) */
  processIntro?: string;
  /** CAD/clay vs final render from the same camera → before/after slider (public/media/compare/). */
  compare?: { before: string; after: string; width: number; height: number; beforeLabel?: string; afterLabel?: string }[];
  /** 360° turntable frames → drag-to-rotate viewer (public/media/spin/<name>/01.webp…). */
  spin?: { name: string; frames: number; width: number; height: number };
}

/** "Industrial design" / "Mechanical design" when the studio also designed the product, else null */
export const designCredit = (p: Project, lang: Lang = 'en') =>
  p.industrialDesign ? (lang === 'ar' ? 'تصميم صناعي' : 'Industrial design') : p.mechanicalDesign ? (lang === 'ar' ? 'تصميم ميكانيكي' : 'Mechanical design') : null;
const titleCase = (t: string) => t.split(' ').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
/** project type with the design credit, e.g. "Mechanical Design + Product Visualization" */
export const fullType = (p: Project, lang: Lang = 'en') => { const c = designCredit(p, lang); return c ? `${lang === 'ar' ? c : titleCase(c)} + ${p.type}` : p.type; };

export const projects: Project[] = [
  {
    slug: 'autonomous-cleaning-robot-animation',
    number: '01',
    title: 'Autonomous Cleaning Robot',
    type: 'Product Commercial',
    industry: 'Robotics · Commercial Cleaning',
    service: 'animation',
    industrialDesign: true,
    summary:
      'A cinematic launch film for a commercial floor-cleaning robot — spotlight reveals, X-ray internals and navigation graphics.',
    seoTitle: 'Cleaning Robot — 3D Product Commercial',
    seoDescription:
      'Cinematic 3D product animation for an autonomous cleaning robot: dramatic reveal, X-ray view of internal parts, brush close-ups and navigation graphics.',
    challenge:
      'A cleaning robot is a technical product sold to facility managers — it has to look premium, but it also has to explain how it works: brushes, sensors, navigation and autonomy.',
    approach:
      'We designed the product itself (its form, proportions, surfaces and light details) as well as the film, so the animation was built directly from our own design model. We built the story in three beats: a moody spotlight reveal to establish the product as a hero object, macro shots of brushes and sensors to prove quality, and a transparent X-ray pass plus animated path graphics to explain autonomous navigation.',
    result:
      'A wide 21:9 cinematic master for website and presentations, plus a vertical 9:16 cut for social media — all from the same 3D scene.',
    deliverables: ['Industrial design', 'Product reveal', 'X-ray / internal view', 'Feature animation', 'Social-media cut'],
    formats: ['21:9 cinematic', '9:16 vertical'],
    process: [
      { name: 'cleaning-robot-rhino', width: 1400, height: 760, caption: 'Rhino: the surface model in top, perspective, front and right views' },
      { name: 'cleaning-robot-keyshot', width: 1400, height: 752, caption: 'KeyShot: materials and lighting set up on the original model' },
    ],
    media: [
      { name: 'cleaning-robot', aspect: 'cinema', width: 1920, height: 836, duration: 'PT15S', label: 'Cinematic master · 21:9' },
      { name: 'cleaning-robot-vertical', aspect: 'portrait', width: 1080, height: 1920, duration: 'PT15S', label: 'Social cut · 9:16' },
    ],
  },
  {
    slug: 'service-robot-product-animation',
    number: '02',
    title: 'Hospitality Service Robot',
    type: 'Product Reveal',
    industry: 'Robotics · Hospitality',
    service: 'animation',
    industrialDesign: true,
    summary:
      'A friendly product reveal for a restaurant delivery robot — animated face display, UI screens and ambient light details.',
    seoTitle: 'Service Robot — 3D Product Reveal',
    seoDescription:
      '3D product reveal animation for a restaurant and hotel delivery robot, featuring an animated character display, touchscreen UI and glowing light-line details.',
    challenge:
      'Service robots work next to guests, so the brand needed to feel approachable and trustworthy — not cold or industrial.',
    approach:
      'We designed the product itself (its form, proportions, surfaces and light-line details) as well as the film, so the animation was built directly from our own design model. Close-ups of the light lines and glossy shell set a premium tone, then the face display comes alive with a smile and switches into the ordering interface. A slow pull-back reveals the full robot and its tray system.',
    result:
      'A 15-second vertical film designed for social media and trade-show screens, showing both personality and function.',
    deliverables: ['Industrial design', 'Product reveal', 'Screen / UI animation', 'Detail close-ups'],
    formats: ['9:16 vertical'],
    process: [
      { name: 'service-robot-rhino', width: 1400, height: 786, caption: 'Rhino: the surface model in top, perspective, front and right views' },
      { name: 'service-robot-keyshot', width: 1400, height: 736, caption: 'KeyShot: materials and lighting set up on the original model' },
    ],
    media: [{ name: 'service-robot', aspect: 'portrait', width: 1080, height: 1920, duration: 'PT15S' }],
  },
  {
    slug: 'smart-sensor-exploded-view-animation',
    number: '03',
    title: 'Smart Pressure Sensor',
    type: 'Exploded View Animation',
    industry: 'Consumer Electronics · Health Tech',
    service: 'animation',
    industrialDesign: true,
    summary:
      'An exploded-view animation that opens a compact smart device layer by layer — shell, flex circuit, PCB and display.',
    seoTitle: 'Smart Sensor — Exploded View Animation',
    seoDescription:
      '3D exploded view animation of a compact smart pressure-sensor device, revealing housing, flexible circuit, PCB electronics and a live display UI.',
    challenge:
      'The value of this device is hidden inside it. Photos can only show a smooth shell; buyers needed to see the engineering.',
    approach:
      'We designed the product itself (its form, proportions and surfaces) as well as the film, so the animation was built directly from our own design model. Starting on a macro texture shot, the device separates into its components in a clean, controlled exploded view, with warm light tracing the circuitry. It then reassembles and the display switches on to show a real-time reading.',
    result:
      'A clear, satisfying explainer that communicates build quality and technology in 15 seconds — ideal for launch campaigns and crowdfunding pages.',
    deliverables: ['Industrial design', 'Exploded view', 'Material close-ups', 'Display UI animation'],
    formats: ['9:16 vertical'],
    process: [
      { name: 'smart-sensor-keyshot', width: 1400, height: 768, caption: 'KeyShot: materials and lighting set up on the original model' },
    ],
    media: [{ name: 'handheld-device', aspect: 'portrait', width: 1080, height: 1920, duration: 'PT15S' }],
  },
  {
    slug: 'retail-assistant-robot-commercial',
    number: '04',
    title: 'Retail Assistant Robot',
    type: 'Product Commercial',
    industry: 'Robotics · Retail',
    service: 'animation',
    industrialDesign: true,
    summary:
      'A clean, bright commercial for an in-store assistant robot, highlighting its sculpted form and interactive touchscreen.',
    seoTitle: 'Retail Robot — 3D Product Commercial',
    seoDescription:
      '3D product commercial for a retail assistant robot: sculpted form, light-line details and an animated touchscreen interface in a bright studio environment.',
    challenge:
      'The robot had to feel modern and welcoming for shoppers, and the software experience needed to be shown alongside the hardware.',
    approach:
      'We designed the product itself (its sculpted form, proportions, surfaces and light details) as well as the film, so the animation was built directly from our own design model. A bright studio set and soft shadows keep the focus on the sculpted shell. Camera moves follow the curves of the body, then the screen animates into its greeting and menu.',
    result:
      'A premium vertical film for the product launch and social channels, reusable for retail presentations.',
    deliverables: ['Industrial design', 'Product commercial', 'UI screen animation', 'Studio renders'],
    formats: ['9:16 vertical'],
    process: [
      { name: 'retail-robot-rhino-views', width: 1400, height: 828, caption: 'Rhino: the surface model in top, side and front views' },
      { name: 'retail-robot-rhino-perspective', width: 1400, height: 946, caption: 'Rhino: the body and screen head in perspective' },
      { name: 'retail-robot-sketches', width: 1200, height: 686, caption: 'Pencil concept sketches: early form and proportion studies' },
    ],
    media: [{ name: 'reception-robot', aspect: 'portrait', width: 1080, height: 1920, duration: 'PT15S' }],
  },
  {
    slug: 'surgical-operating-table-mechanism-animation',
    number: '05',
    title: 'Surgical Operating Table',
    type: 'Mechanism Animation',
    industry: 'Medical Devices',
    service: 'animation',
    summary:
      'A technical mechanism animation showing every movement of an electro-hydraulic operating table, with on-screen feature callouts.',
    seoTitle: 'Operating Table — Mechanism Animation',
    seoDescription:
      '3D mechanism animation of a medical operating table showing electro-hydraulic tilting, adjustable headrest, removable leg and arm rests and accessories.',
    challenge:
      'Operating tables have dozens of positions and accessories. Sales teams needed one video that explains all of them clearly to hospitals and distributors.',
    approach:
      'Each movement — tilting, back and leg sections, headrest and accessories — is animated in sequence from the angle that explains it best, paired with short on-screen text.',
    result:
      'A complete product explainer designed for tenders, exhibitions and distributor training.',
    deliverables: ['Mechanism animation', 'Feature callouts', 'Accessory showcase'],
    formats: ['16:9 landscape'],
    media: [{ name: 'operating-table', aspect: 'landscape', width: 1196, height: 720, duration: 'PT1M22S' }],
  },
  {
    slug: 'electric-water-heater-product-visualization',
    number: '06',
    title: 'Electric Water Heater',
    type: 'Product Visualization',
    industry: 'Home Appliances',
    service: 'visualization',
    mechanicalDesign: true,
    summary:
      'Photoreal visualization of a home water heater — control dial, temperature gauge and premium finish in motion.',
    seoTitle: 'Water Heater — 3D Product Visualization',
    seoDescription:
      'Photorealistic 3D product visualization and animation of an electric water heater, highlighting the control dial, temperature gauge, materials and finish.',
    challenge:
      'Water heaters look alike on a shop shelf. The brand wanted to show the design details and quality finish that set this model apart.',
    approach:
      'We also did the mechanical design of the product, so the visualization was built directly from our own engineering model. Slow, close camera moves across the enamel finish, chrome trim and control interface, with the dial and gauge animated to show how simply the product is used.',
    result:
      'A 40-second product film plus hero stills for e-commerce listings and retail screens.',
    deliverables: ['Mechanical design', 'Product film', 'Hero renders', 'Feature close-ups'],
    formats: ['16:9 landscape'],
    processIntro:
      'Photos from the real thing: our prototypes during development, and the heater on the actual factory production line after the mechanical design went into manufacturing.',
    process: [
      { name: 'water-heater-production-line', width: 1400, height: 1252, caption: 'The actual production line, with heaters moving through assembly' },
      { name: 'water-heater-units-on-line', width: 900, height: 1200, caption: 'Production units on the factory line' },
      { name: 'water-heater-prototype', width: 900, height: 1200, caption: 'Prototype unit during development' },
      { name: 'water-heater-control-detail', width: 900, height: 1200, caption: 'Prototype: control dial and metal trim detail' },
      { name: 'water-heater-sample-top', width: 900, height: 676, caption: 'Prototype: top cover and control housing' },
    ],
    media: [{ name: 'water-heater', aspect: 'landscape', width: 1920, height: 1080, duration: 'PT40S' }],
  },
  {
    slug: 'hotel-delivery-robot-product-reveal',
    number: '07',
    title: 'Hotel Room-Delivery Robot',
    type: 'Cinematic Product Reveal',
    industry: 'Robotics · Hotels & Hospitality',
    service: 'animation',
    industrialDesign: true,
    summary:
      'A cinematic reveal for an autonomous hotel delivery robot — fog and light-beam reveal, a room-number display, fingerprint-secured drawers and a friendly face.',
    seoTitle: 'Delivery Robot — 3D Product Reveal',
    seoDescription:
      'Cinematic 3D product reveal of a hotel room-delivery robot: fog and light-beam reveal, room-number display, fingerprint-secured drawers and a friendly face.',
    challenge:
      'A delivery robot walks the same corridors as hotel guests. It had to look premium enough for luxury hotels while making its job — secure, room-to-room delivery — instantly clear.',
    approach:
      'We designed the product itself (its form, proportions, surfaces and light details) as well as the film, so the animation was built directly from our own design model. The film opens in darkness, with fog and a single light beam sculpting the silhouette and its light strip. It then moves close: the display shows the destination room, the camera glides over fingerprint-secured drawers, and the face animates into a smile before a full reveal of the robot and a closing brand card.',
    result:
      'A 20-second vertical film built for launch campaigns, social media and hotel sales presentations — premium in tone, and clear about what the robot does.',
    deliverables: ['Industrial design', 'Cinematic product reveal', 'Screen / UI animation', 'Feature close-ups'],
    formats: ['9:16 vertical'],
    process: [
      { name: 'hotel-robot-sketches', width: 735, height: 250, caption: 'Concept sketches: silhouette studies for the body' },
      { name: 'hotel-robot-exploded', width: 1024, height: 1024, caption: 'Exploded view of the modular body, drawers and internal parts' },
    ],
    media: [{ name: 'hotel-delivery-robot', aspect: 'portrait', width: 720, height: 1280, duration: 'PT20S' }],
  },
  {
    slug: 'gold-jewelry-3d-product-animation',
    uploadDate: '2026-12-05',
    number: '08',
    title: 'Gold Jewelry Collection',
    type: 'Jewelry Commercial',
    industry: 'Jewelry · Luxury',
    service: 'animation',
    summary:
      'Five cinematic 3D films for a fine-jewelry collection — two diamond halo rings, a pear-cut solitaire, a pearl necklace and a filigree bracelet, lit like a luxury campaign.',
    seoTitle: 'Gold Jewelry — 3D Product Animation',
    seoDescription:
      'Cinematic 3D jewelry animation for a gold collection: halo rings, a pear-cut solitaire, a pearl necklace and a filigree bracelet in macro and orbit shots.',
    challenge:
      'Jewelry sells on sparkle, metal and fine detail — things that are hard to capture on camera without reflections, dust and endless retouching. Each piece needed to feel precious and true to its design.',
    approach:
      'Each piece got its own dark, moody stage. A single spotlight reveals the diamond halo ring before macro shots travel across the stones, the prongs and the engraved band. A second halo ring turns slowly against black, its stones throwing starburst sparkles as the camera glides along the pavé band. The pear-cut solitaire sits on a wet, reflective surface with drifting light particles, and the camera orbits the pearl necklace as a beam of light traces the chain. The filigree bracelet gets slow macro passes over its hand-worked gold beads and clasp before a final hero shot on drifting gold bokeh.',
    result:
      'Five 12–15-second 16:9 films ready for product pages, social ads and launch campaigns — a consistent luxury look across the whole collection, from the same accurate 3D models.',
    deliverables: ['Jewelry commercial', 'Macro close-ups', 'Spotlight reveal', 'Orbit shots'],
    formats: ['16:9 landscape'],
    media: [
      { name: 'jewelry-diamond-ring', aspect: 'landscape', width: 1920, height: 1080, duration: 'PT15S', label: 'Diamond halo ring' },
      { name: 'jewelry-pearl-necklace', aspect: 'landscape', width: 1920, height: 1080, duration: 'PT15S', label: 'Pearl necklace' },
      { name: 'jewelry-halo-ring-sparkle', aspect: 'landscape', width: 1920, height: 1080, duration: 'PT15S', label: 'Halo engagement ring' },
      { name: 'jewelry-gold-bracelet', aspect: 'landscape', width: 1920, height: 1080, duration: 'PT12S', label: 'Filigree bead bracelet' },
      { name: 'jewelry-pear-ring', aspect: 'landscape', width: 1280, height: 720, duration: 'PT15S', label: 'Pear-cut solitaire ring' },
    ],
  },
  {
    slug: 'wireless-earbuds-exploded-view-animation',
    uploadDate: '2026-12-05',
    number: '09',
    title: 'Wireless Earbuds',
    type: 'Exploded View · Concept',
    industry: 'Consumer Electronics · Audio',
    service: 'animation',
    summary:
      'A personal concept study: an exploded-view animation that takes true-wireless earbuds and their charging case apart, layer by layer.',
    seoTitle: 'Earbuds — Exploded View Animation',
    seoDescription:
      'Concept 3D exploded view animation of wireless earbuds and charging case: ear tip, driver, coil, battery and PCB separate in a clean, controlled sequence.',
    challenge:
      'Earbuds pack a speaker driver, battery, antenna and circuit board into something the size of a fingertip — none of which a photo can show. This self-initiated study set out to make that hidden engineering easy to read.',
    approach:
      'The film opens on the closed case, lifts the earbuds out and moves into a close-up of one bud. It then separates into its parts — ear tip, mesh, driver, copper coil, battery and PCB — in a calm, readable exploded view. The case follows: lid, hinge, battery, wireless-charging coil and USB-C board stack apart before everything clicks back together.',
    result:
      'A 13-second 16:9 explainer showing the exploded-view style for consumer electronics — the same approach used for product launches, crowdfunding pages and tech-spec videos.',
    deliverables: ['Exploded view', 'Internal components', 'Assembly sequence'],
    formats: ['16:9 landscape'],
    media: [{ name: 'earbuds-exploded-view', aspect: 'landscape', width: 1920, height: 1080, duration: 'PT13S', label: 'Exploded view · concept' }],
  },
  {
    slug: 'smartwatch-exploded-view-animation',
    uploadDate: '2026-12-05',
    number: '10',
    title: 'Smartwatch',
    type: 'Exploded View · Concept',
    industry: 'Consumer Electronics · Wearables',
    service: 'animation',
    summary:
      'A personal concept study: an exploded-view animation that opens a round smartwatch from cover glass to heart-rate sensor, then puts it back together.',
    seoTitle: 'Smartwatch — Exploded View Animation',
    seoDescription:
      'Concept 3D exploded view animation of a round smartwatch: cover glass, bezel, display, circuit board, battery, charging coil and sensor in one clean sequence.',
    challenge:
      'A smartwatch hides a display stack, a circuit board, a battery and a wireless-charging coil inside a case barely a centimetre thick. This self-initiated study set out to show all of it in one continuous, easy-to-follow move.',
    approach:
      'The film starts on a macro of the curved cover glass, then the glass and bezel lift away to reveal the circuit board. The camera swings to the side as every layer — glass, bezel, display, PCB, battery and the glowing charging coil — spreads out along a single axis, then turns to the case back with its heart-rate sensor. Everything reassembles and the watch face switches on.',
    result:
      'A 14-second 16:9 exploded-view film for wearables — the same approach used for launch videos, crowdfunding pages and spec-sheet explainers.',
    deliverables: ['Exploded view', 'Internal components', 'Screen / UI reveal', 'Assembly sequence'],
    formats: ['16:9 landscape'],
    media: [{ name: 'smartwatch-exploded-view', aspect: 'landscape', width: 1920, height: 1080, duration: 'PT14S', label: 'Exploded view · concept' }],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Projects with text in the page language (Arabic text in projects.ar.ts; media/numbers unchanged). */
const toAr = (p: Project): Project => {
  const a = projectsAr[p.slug];
  if (!a) return p;
  const { mediaLabels, captions, ...text } = a;
  return {
    ...p,
    ...text,
    media: p.media.map((m, i) => ({ ...m, label: mediaLabels?.[i] ?? m.label })),
    process: p.process?.map((x, i) => ({ ...x, caption: captions?.[i] ?? x.caption })),
  };
};
export const projectsIn = (lang: Lang): Project[] => (lang === 'ar' ? projects.map(toAr) : projects);
export const getProjectIn = (slug: string, lang: Lang) => projectsIn(lang).find((p) => p.slug === slug);
