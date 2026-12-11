/**
 * Industry landing pages (/industries/ and /industries/<slug>/).
 * Only industries backed by real projects in projects.ts — add one when there is work to show.
 * Never invent clients, numbers or results here; project titles stay generic (no brand names).
 */

export interface Industry {
  slug: string;
  name: string; // short name for cards, nav and breadcrumbs
  h1: string;
  seoTitle: string; // ≤ 45 chars (template adds "| Walaa 3D Animation")
  seoDescription: string; // 140–160 chars
  intro: string;
  /** media name of the hero loop (public/media/video/<name>-loop.*) */
  hero: { name: string; width: number; height: number; label: string };
  /** optional row of (portrait) loops shown instead of the single hero video on the page */
  heroGrid?: { name: string; width: number; height: number; label: string }[];
  /** project slugs, best first */
  projects: string[];
  useCases: { title: string; text: string }[];
  why: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
}

export const industries: Industry[] = [
  {
    slug: 'robotics-animation',
    name: 'Robotics',
    h1: '3D animation for robotics companies',
    seoTitle: '3D Robot Animation & Visualization',
    seoDescription: 'Cinematic 3D animation and photoreal renders for service, delivery, cleaning and retail robots — built from your CAD by a designer who also designs robots.',
    intro:
      'Robots are hard to film before they exist and hard to explain once they do. I create launch films, feature animations and photoreal renders for service, delivery, cleaning and retail robots, built directly from your CAD. For four of the robots below I also did the industrial design itself.',
    hero: { name: 'hotel-delivery-robot', width: 720, height: 1280, label: 'Hotel room-delivery robot — cinematic 3D product reveal' },
    heroGrid: [
      { name: 'hotel-delivery-robot', width: 720, height: 1280, label: 'Hotel room-delivery robot — 3D product reveal' },
      { name: 'service-robot', width: 1080, height: 1920, label: 'Hospitality service robot — 3D product animation' },
      { name: 'reception-robot', width: 1080, height: 1920, label: 'Retail assistant robot — 3D product commercial' },
    ],
    projects: ['autonomous-cleaning-robot-animation', 'hotel-delivery-robot-product-reveal', 'service-robot-product-animation', 'retail-assistant-robot-commercial'],
    useCases: [
      { title: 'Launch & trade-show films', text: 'A cinematic film that introduces the robot, its environment and its key features — for launches, exhibitions and your website hero.' },
      { title: 'How-it-works animation', text: 'Sensors, navigation, docking, lifting or cleaning systems shown clearly, so buyers understand the technology in seconds.' },
      { title: 'Exploded & internal views', text: 'Shells open up to reveal batteries, drives, compute and sensors — ideal for engineering-minded buyers and investors.' },
      { title: 'In-context scenes', text: 'The robot working in a hotel corridor, restaurant, store or warehouse, without booking a location or a film crew.' },
      { title: 'Investor & pre-sale visuals', text: 'Photoreal renders and short clips before the first production unit exists, for pitch decks, crowdfunding and pre-orders.' },
      { title: 'Social cut-downs', text: '9:16, 1:1 and 4:5 versions of every film for LinkedIn, Instagram, TikTok and paid campaigns.' },
    ],
    why: [
      { title: 'I design robots, not just animate them', text: 'I did the industrial design of the cleaning, service, retail and hotel delivery robots shown here, so I know how shells, sensors and drive units fit together.' },
      { title: 'Accurate to your CAD', text: 'Your engineering model is the source of truth. Proportions, part lines and mechanisms stay correct in every shot.' },
      { title: 'Motion that makes sense', text: 'Robots move like real machines, at believable speeds and with real clearances, which engineers and buyers notice.' },
    ],
    faqs: [
      { q: 'Can you animate a robot before the prototype is finished?', a: 'Yes. All I need is the CAD model, or sketches and drawings I can model from. Many robotics teams use the film and renders for investors, pre-sales and trade shows while engineering continues.' },
      { q: 'Can you show the robot moving and navigating?', a: 'Yes. I animate driving, turning, docking, arm and lift movements, screens and lights, and can show navigation paths or sensor fields as clean graphics so the technology is easy to understand.' },
      { q: 'Do you also design robots?', a: 'Yes. Besides animation I offer product and industrial design. I designed several of the robots in my portfolio, and the same model is then reused for renders and animation, so you do not pay for modeling twice.' },
      { q: 'Which CAD formats do you accept?', a: 'STEP, IGES, SolidWorks, Creo, Rhino, OBJ and FBX all work. Large assemblies are fine; I simplify internal parts that never appear on screen.' },
    ],
  },
  {
    slug: 'medical-device-animation',
    name: 'Medical Devices',
    h1: '3D animation for medical devices',
    seoTitle: 'Medical Device 3D Animation',
    seoDescription: 'Precise 3D animation and renders for medical devices and health tech: mechanism animations, exploded views and product films built from your engineering CAD.',
    intro:
      'Medical devices have to be shown precisely and explained clearly. I create mechanism animations, exploded views and product films for medical equipment and health-tech devices — accurate to your CAD, calm in tone and clear enough for clinicians, buyers and distributors.',
    hero: { name: 'operating-table', width: 1196, height: 720, label: 'Surgical operating table — 3D mechanism animation' },
    projects: ['surgical-operating-table-mechanism-animation', 'smart-sensor-exploded-view-animation'],
    useCases: [
      { title: 'Mechanism animation', text: 'Adjustments, positions, folding and locking movements shown step by step — far clearer than a manual or a photo.' },
      { title: 'Exploded views', text: 'Show the layers of a device — housing, electronics, sensors, battery — to explain how it is built and why it is reliable.' },
      { title: 'Sales & distributor films', text: 'A clear product film your sales team and distributors can use in meetings, at congresses and online.' },
      { title: 'Training & onboarding', text: 'Short animations that show staff how to set up, adjust or clean a device, reusable across languages.' },
      { title: 'Photoreal product renders', text: 'Clean studio images and in-context scenes for catalogs, tenders, websites and congress booths.' },
      { title: 'Before production', text: 'Visuals from CAD while the device is still in development or certification, so marketing can start early.' },
    ],
    why: [
      { title: 'Engineering background', text: 'With mechanical engineering and industrial design expertise, I read assemblies and mechanisms the way your engineers do.' },
      { title: 'Accuracy first', text: 'Every movement follows the real kinematics and limits of the device. Nothing moves in a way the product cannot.' },
      { title: 'Clear, calm storytelling', text: 'The tone suits clinical buyers: precise, uncluttered and focused on how the device works.' },
    ],
    faqs: [
      { q: 'Can you show how a medical device moves or adjusts?', a: 'Yes. Mechanism animation is one of my specialties: I animate the real ranges of motion from your CAD, such as tilting, lifting, folding or locking, and can add callouts that explain each function.' },
      { q: 'Do you need the full engineering model?', a: 'A STEP or native CAD export is ideal. If some data is confidential, I can work with a simplified model of the exterior and the moving parts only.' },
      { q: 'Can the animation be used for training?', a: 'Yes. Animations can be split into short clips per task, with on-screen text that is easy to translate, so they work for onboarding, service and sales teams.' },
      { q: 'Will you keep our project confidential?', a: 'Yes. Client names are never published without permission, and I am happy to sign an NDA before receiving files.' },
    ],
  },
  {
    slug: 'consumer-electronics-animation',
    name: 'Consumer Electronics',
    h1: '3D animation for consumer electronics',
    seoTitle: 'Consumer Electronics 3D Animation',
    seoDescription: 'Exploded views, product reveals and photoreal renders for gadgets, wearables, audio and smart devices — 3D animation built from your CAD for launches and ads.',
    intro:
      'Gadgets sell on details: the finish, the fit of the parts, the clever internals. I create exploded-view animations, product reveals and photoreal renders for wearables, audio, sensors and smart devices — the kind of visuals that make a launch page and an ad stop the scroll.',
    hero: { name: 'smartwatch-exploded-view', width: 1920, height: 1080, label: 'Smartwatch exploded view — 3D animation concept' },
    projects: ['smart-sensor-exploded-view-animation', 'smartwatch-exploded-view-animation', 'wireless-earbuds-exploded-view-animation'],
    useCases: [
      { title: 'Exploded-view animation', text: 'The device opens layer by layer — glass, frame, board, battery, sensors — to show the engineering inside.' },
      { title: 'Product reveal', text: 'A short, cinematic reveal for launch day, product pages and ads, with studio lighting and sound design.' },
      { title: 'Feature callouts', text: 'Animated highlights of buttons, ports, sensors and materials, each explained in a few words.' },
      { title: 'Colour & finish variants', text: 'Every colourway rendered from one model, without producing samples for each finish.' },
      { title: 'E-commerce images', text: 'Consistent white-background and lifestyle renders for your store, Amazon and retailers.' },
      { title: 'Social-first edits', text: 'Vertical and square versions designed for Reels, TikTok and paid social, not just cropped.' },
    ],
    why: [
      { title: 'Built from real CAD', text: 'Part lines, tolerances and internal layouts stay true to the product you will actually ship.' },
      { title: 'Photoreal materials', text: 'Glass, anodised metal, soft-touch plastics and silicone rendered with convincing detail in KeyShot.' },
      { title: 'Designer’s eye', text: 'An industrial designer knows which details make a device feel premium, and frames them on purpose.' },
    ],
    faqs: [
      { q: 'What is an exploded-view animation?', a: 'An animation where the product separates into its parts and comes back together, showing how it is built. It is one of the most effective ways to present the quality and engineering of a compact device.' },
      { q: 'Can you make visuals before production samples exist?', a: 'Yes. Everything is built from your CAD, so renders and animation can be ready for pre-orders, crowdfunding and launch while production is still being set up.' },
      { q: 'Can you render all our colour options?', a: 'Yes. Once the model and materials are set up, extra colourways and finishes are quick to add, which is far cheaper than photographing samples of every version.' },
      { q: 'Which formats do you deliver?', a: 'MP4 up to 4K in 16:9, 9:16, 1:1 and 4:5, plus still renders as high-resolution PNG or JPG for web and print.' },
    ],
  },
  {
    slug: 'home-appliance-visualization',
    name: 'Home Appliances',
    h1: '3D visualization for home appliances',
    seoTitle: 'Home Appliance 3D Rendering & Animation',
    seoDescription: 'Photoreal renders and 3D animation for home appliances — from a designer who has taken an appliance through mechanical design, prototypes and the production line.',
    intro:
      'Appliance brands need consistent, accurate visuals for catalogs, retailers and launches. I create photoreal renders and product animations for home appliances — and I know the product side too: I did the mechanical design of the water heater below, from prototypes to the factory production line.',
    hero: { name: 'water-heater', width: 1920, height: 1080, label: 'Electric water heater — 3D product visualization' },
    projects: ['electric-water-heater-product-visualization'],
    useCases: [
      { title: 'Catalog & retailer images', text: 'Consistent studio renders of every model and size, ready for catalogs, retailer listings and packaging.' },
      { title: 'Lifestyle scenes', text: 'The appliance in a kitchen, bathroom or utility room, without building a set or hiring a photographer.' },
      { title: 'Feature & cutaway visuals', text: 'Show insulation, heating elements, controls or internal layouts with cutaways and exploded views.' },
      { title: 'Launch animation', text: 'A short film for a new product line, for trade fairs, distributors and social media.' },
      { title: 'Variants & ranges', text: 'Colours, finishes and capacities rendered from one model, so a whole range looks consistent.' },
      { title: 'Mechanical design support', text: 'Beyond visuals, I can support the product itself with mechanical design and CAD.' },
    ],
    why: [
      { title: 'I have been on the production line', text: 'I did the mechanical design of an electric water heater that went from prototypes into factory production, so I understand how appliances are really made.' },
      { title: 'Consistent across a range', text: 'One lighting setup and camera style for every model keeps your catalog clean and professional.' },
      { title: 'Cheaper than reshoots', text: 'When a product changes, the render is updated in the model — no new samples or photo shoots.' },
    ],
    faqs: [
      { q: 'Can renders replace product photography for our catalog?', a: 'For most catalog and e-commerce images, yes. Renders are perfectly consistent, can be made before samples exist and are easy to update when a model changes. Many brands still use photography for lifestyle shots with people.' },
      { q: 'Can you show the inside of an appliance?', a: 'Yes. Cutaways and exploded views from your CAD show heating elements, insulation, motors or controls clearly, which helps both sales teams and installers.' },
      { q: 'We have no CAD model. Can you still help?', a: 'Yes. I can model the product from drawings, photos or a physical sample. That model can then be reused for every render and animation.' },
      { q: 'Do you offer mechanical design too?', a: 'Yes. Alongside visualization I offer product, industrial and mechanical design support, from concept to CAD ready for prototyping.' },
    ],
  },
  {
    slug: 'jewelry-3d-animation',
    name: 'Jewelry',
    h1: '3D animation for jewelry brands',
    seoTitle: 'Jewelry 3D Animation & Rendering',
    seoDescription: 'Photoreal jewelry 3D animation and renders: gold, diamonds and pearls with realistic sparkle, for collection launches, e-commerce and social media campaigns.',
    intro:
      'Jewelry is all about light. I create photoreal 3D animations and renders of rings, necklaces and bracelets with realistic gold, gemstone sparkle and pearl lustre — for collection launches, product pages and social media, without photographing every piece.',
    hero: { name: 'jewelry-halo-ring-sparkle', width: 1920, height: 1080, label: 'Diamond halo ring — 3D jewelry animation' },
    projects: ['gold-jewelry-3d-product-animation'],
    useCases: [
      { title: 'Collection launch films', text: 'A short cinematic film that presents a new collection with elegant camera moves and lighting.' },
      { title: 'Sparkle close-ups', text: 'Slow, macro-style shots of stones catching the light, made for Reels, TikTok and ads.' },
      { title: 'E-commerce renders', text: 'Clean, consistent images of every piece and every metal colour for your online store.' },
      { title: '360° turntables', text: 'A smooth rotation of each piece so customers can see it from every angle before buying.' },
      { title: 'Variants without samples', text: 'Yellow, white and rose gold, different stones and sizes, rendered from one model.' },
      { title: 'Pre-production visuals', text: 'Show and sell designs before they are cast, for pre-orders and custom-piece approvals.' },
    ],
    why: [
      { title: 'Realistic metal and stones', text: 'Careful materials and lighting for gold, diamonds and pearls, so pieces look real, not plastic.' },
      { title: 'Built from your CAD', text: 'Jewelry CAD files are used directly, so stone settings and proportions stay exact.' },
      { title: 'Social-ready', text: 'Every film is delivered in vertical and square formats designed for social media.' },
    ],
    faqs: [
      { q: 'Can you work from our jewelry CAD files?', a: 'Yes. Files from jewelry CAD software exported as STL, OBJ, STEP or 3DM work well, and keep stone settings and proportions exact.' },
      { q: 'Can renders show every metal colour?', a: 'Yes. Once a piece is set up, yellow, white and rose gold, or different stones, are quick to render — much cheaper than casting and photographing every version.' },
      { q: 'Is 3D better than photographing jewelry?', a: 'Jewelry is notoriously hard to photograph because of reflections. 3D gives full control over light and sparkle, perfect consistency across a collection, and visuals before pieces are made. Photography still works well for shots on a model.' },
      { q: 'Which formats do you deliver?', a: 'MP4 films up to 4K in 16:9, 9:16, 1:1 and 4:5, plus high-resolution stills for your store and print.' },
    ],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
/** Industry pages that feature this project (used for links from project pages). */
export const industriesFor = (projectSlug: string) => industries.filter((i) => i.projects.includes(projectSlug));

import type { Lang } from '@/i18n';
import { industriesAr } from './industries.ar';
/** Industries in the page language (Arabic text in industries.ar.ts). */
export const industriesIn = (lang: Lang): Industry[] =>
  lang === 'ar'
    ? industries.map((i) => {
        const { heroLabel, gridLabels, ...a } = industriesAr[i.slug];
        return { ...i, ...a, hero: { ...i.hero, label: heroLabel }, heroGrid: i.heroGrid?.map((g, k) => ({ ...g, label: gridLabels?.[k] ?? g.label })) };
      })
    : industries;
export const getIndustryIn = (slug: string, lang: Lang) => industriesIn(lang).find((i) => i.slug === slug);
export const industriesForIn = (projectSlug: string, lang: Lang) => industriesIn(lang).filter((i) => i.projects.includes(projectSlug));
