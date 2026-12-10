/**
 * Global site settings — brand, SEO defaults and contact details.
 * Values marked TODO are placeholders until Walaa provides the real ones.
 */
export const site = {
  brand: 'Walaa 3D Animation',
  shortName: 'Walaa 3D',
  person: 'Walaa Ramadan',
  jobTitle: '3D Product Visualization & Technical Animation Specialist',
  /** Full professional title (About page, author bio, schema description). */
  role: '3D Product Visualization & Technical Animation Specialist with Industrial Design and Mechanical Engineering expertise',
  title: '3D Product Animation & Visualization | Walaa Ramadan',
  titleTemplate: '%s | Walaa 3D Animation',
  description:
    'Cinematic 3D product animation and visualization for brands, startups and manufacturers — product reveals, exploded views, mechanisms and launch videos.',
  locale: 'en_US',
  ogImage: '/og-default.jpg',
  themeColor: '#ECECEA',

  contact: {
    email: 'contact@walaa3d.studio', // Cloudflare Email Routing → forwards to Walaa's Gmail
    phone: '+201552330060', // calls (E.164)
    phoneDisplay: '+20 155 233 0060',
    whatsapp: '201552330060', // wa.me format: international, no "+" or spaces
    location: 'Cairo, Egypt · Working worldwide',
  },

  // All profiles are listed in JSON-LD sameAs + llms.txt (helps search engines connect them).
  // Only the ones in `socialButtons` (below) are shown as icons in the header, mobile menu and footer.
  social: {
    instagram: 'https://www.instagram.com/walaa_3d_product_animation/',
    tiktok: 'https://www.tiktok.com/@walaa3danimation',
    youtube: 'https://www.youtube.com/@walaa3danimation',
    linkedin: 'https://www.linkedin.com/company/walaa-3d-product-animation/',
    behance: 'https://www.behance.net/walaaramadan',
    pinterest: 'https://www.pinterest.com/wramadandesign/',
  },

  /** Social icons shown on the site (SocialLinks.astro), in display order. */
  socialButtons: ['linkedin', 'instagram'],

  /**
   * Contact form backend: FormSubmit.co (free, no account). Submissions are emailed to the target.
   * `formTarget` can be the plain address or — after activation — the private alias FormSubmit
   * emails you (a random string), which hides the address from spam bots.
   */
  formTarget: 'contact@walaa3d.studio',

  /** Google Analytics 4 Measurement ID (property "walaa3d.studio"). Loaded on production builds only. */
  gaId: 'G-ZDJVYQ1BJS',
} as const;

export const nav = [
  { label: 'Work', href: '/work/' },
  { label: 'Services', href: '/services/' },
  { label: 'Industries', href: '/industries/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Process', href: '/#process' },
  { label: 'About', href: '/about/' },
  { label: 'Blog', href: '/blog/' },
] as const;

export const telUrl = `tel:${site.contact.phone}`;

export const whatsappUrl =(text = 'Hi Walaa, I have a product I would like to animate.') =>
  site.contact.whatsapp
    ? `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`
    : '';
