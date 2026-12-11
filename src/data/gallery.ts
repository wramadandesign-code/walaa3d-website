/**
 * Product-visualization stills for the 3D carousel (Gallery3D.astro).
 * Files: /public/media/gallery/<slug>.webp (full, ≤1400px) + <slug>-card.webp (420×560 crop).
 * Originals: source-media/stills/. Never use stills where a client logo dominates the frame.
 * Order is interleaved so neighbouring cards show different products.
 */
export interface Still {
  slug: string;
  alt: string;
  /** optional related project page */
  project?: string;
}

export const gallery: Still[] = [
  { slug: 'delivery-robot-face', alt: 'Hotel delivery robot with a friendly face display and cyan light strip', project: 'hotel-delivery-robot-product-reveal' },
  { slug: 'sensor-in-hand', alt: 'Hand holding a smart pressure sensor showing a live reading', project: 'smart-sensor-exploded-view-animation' },
  { slug: 'jewelry-halo-ring-marble', alt: 'Gold diamond halo ring on a black marble block under a soft spotlight', project: 'gold-jewelry-3d-product-animation' },
  { slug: 'navigation-path', alt: 'Cleaning robot following a glowing navigation path', project: 'autonomous-cleaning-robot-animation' },
  { slug: 'service-robot-smile', alt: 'Service robot face display smiling', project: 'service-robot-product-animation' },
  { slug: 'jewelry-bracelet-bokeh', alt: 'Gold filigree bead bracelet with draped chains on a dark stage with gold bokeh', project: 'gold-jewelry-3d-product-animation' },
  { slug: 'smart-camera', alt: 'Minimal white smart home camera on a clean studio background' },
  { slug: 'smartwatch-exploded', alt: 'Exploded smartwatch with cover glass, bezel, circuit board and battery separating from the case', project: 'smartwatch-exploded-view-animation' },
  { slug: 'jewelry-pearl-necklace-light', alt: 'Gold chain necklace with a single pearl in a beam of warm light', project: 'gold-jewelry-3d-product-animation' },
  { slug: 'retail-robot-showcase', alt: 'Retail assistant robot under dramatic dark studio lighting', project: 'retail-assistant-robot-commercial' },
  { slug: 'earbuds-exploded', alt: 'Exploded view of a wireless earbud with driver, coil, battery and circuit board separating', project: 'wireless-earbuds-exploded-view-animation' },
  { slug: 'sensor-exploded', alt: 'Exploded view of a smart sensor separating into its layers', project: 'smart-sensor-exploded-view-animation' },
  { slug: 'fingerprint-drawers', alt: 'Fingerprint-secured delivery drawers with glowing sensors', project: 'hotel-delivery-robot-product-reveal' },
  { slug: 'jewelry-halo-ring-starburst', alt: 'Diamond halo ring throwing starburst sparkles in macro', project: 'gold-jewelry-3d-product-animation' },
  { slug: 'robot-hologram', alt: 'Cleaning robot with holographic interface rings', project: 'autonomous-cleaning-robot-animation' },
  { slug: 'jewelry-pear-ring-sparkle', alt: 'Gold ring with a sparkling pear-cut diamond on a wet reflective surface', project: 'gold-jewelry-3d-product-animation' },
  { slug: 'service-robot-glow', alt: 'Service robot head with glowing light lines', project: 'service-robot-product-animation' },
  { slug: 'sensor-display-macro', alt: 'Macro of a smart sensor display reading 0.0 above a textured pad', project: 'smart-sensor-exploded-view-animation' },
  { slug: 'jewelry-bracelet-filigree', alt: 'Macro of a hand-worked gold filigree bead', project: 'gold-jewelry-3d-product-animation' },
  { slug: 'robot-interaction', alt: 'Silhouette of a person using a delivery robot in a corridor', project: 'hotel-delivery-robot-product-reveal' },
  { slug: 'jewelry-halo-ring-bokeh', alt: 'Gold halo engagement ring on a dark stage with drifting gold bokeh', project: 'gold-jewelry-3d-product-animation' },
  { slug: 'robot-wheel', alt: 'Close-up of a cleaning robot wheel', project: 'autonomous-cleaning-robot-animation' },
  { slug: 'smartwatch-face', alt: 'Round smartwatch with a colourful watch face on a dark reflective stage', project: 'smartwatch-exploded-view-animation' },
  { slug: 'service-robot-profile', alt: 'Service robot side profile with blue light accents', project: 'service-robot-product-animation' },
  { slug: 'sensor-touch', alt: 'Finger pressing the textured pad of a smart sensor', project: 'smart-sensor-exploded-view-animation' },
  { slug: 'jewelry-halo-ring-macro', alt: 'Macro of a diamond halo ring with gold prongs', project: 'gold-jewelry-3d-product-animation' },
  { slug: 'drawer-contents', alt: 'Open robot drawer carrying neatly packed supplies', project: 'hotel-delivery-robot-product-reveal' },
  { slug: 'earbuds-case-exploded', alt: 'Earbud charging case opened into layers: lid, hinge, battery, charging coil and USB-C board', project: 'wireless-earbuds-exploded-view-animation' },
  { slug: 'cleaning-brushes', alt: 'Cleaning robot brushes on a white background', project: 'autonomous-cleaning-robot-animation' },
  { slug: 'jewelry-halo-ring-pave', alt: 'Macro of a gold band set with a row of pavé diamonds', project: 'gold-jewelry-3d-product-animation' },
  { slug: 'service-robot-room', alt: 'Service robot standing in a dark showroom', project: 'service-robot-product-animation' },
  { slug: 'jewelry-pearl-macro', alt: 'Close-up of a lustrous pearl on a fine gold chain', project: 'gold-jewelry-3d-product-animation' },
  { slug: 'sensor-three-quarter', alt: 'Three-quarter view of a dark smart sensor with a light rim', project: 'smart-sensor-exploded-view-animation' },
  { slug: 'jewelry-bracelet-clasp', alt: 'Close-up of a polished gold S-hook clasp on a bracelet', project: 'gold-jewelry-3d-product-animation' },
  { slug: 'delivery-robot-reveal', alt: 'Hotel delivery robot revealed on a dark stage', project: 'hotel-delivery-robot-product-reveal' },
  { slug: 'light-strip-detail', alt: 'Glossy robot surface with a cyan light strip', project: 'autonomous-cleaning-robot-animation' },
  { slug: 'smartwatch-charging-coil', alt: 'Smartwatch case back with heart-rate sensor and a glowing wireless-charging coil', project: 'smartwatch-exploded-view-animation' },
  { slug: 'jewelry-pear-ring-gold', alt: 'Gold wave ring holding a pear-cut diamond on a dark stage', project: 'gold-jewelry-3d-product-animation' },
  { slug: 'drawer-slide', alt: 'Delivery robot drawer sliding open', project: 'hotel-delivery-robot-product-reveal' },
];

import type { Lang } from '@/i18n';
import { galleryAltAr } from './gallery.ar';
export const galleryIn = (lang: Lang): Still[] => (lang === 'ar' ? gallery.map((g) => ({ ...g, alt: galleryAltAr[g.slug] ?? g.alt })) : gallery);
