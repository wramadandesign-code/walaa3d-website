# CLAUDE.md — Walaa 3D Animation website

Portfolio + services site for **Walaa Ramadan**, a 3D product animator with an industrial-design background.
The visual reference is danthree.studio (premium, editorial, video-led), recoloured to a **light gray theme with light gold buttons**.

## Brand & positioning (from the original brief — keep consistent)

- **Brand:** Walaa 3D Animation (short: Walaa 3D). Logo = isometric cube whose front faces form a "W"; gold top face.
- **SEO title (homepage):** `3D Product Animation & Visualization | Walaa Ramadan`
- **Hero headline:** "Bring Your Product to Life in 3D". Subheading: cinematic product animation and visualization for launches, marketing, social media and digital campaigns. CTAs: **Explore Projects** (gold) + **Start a Project** (ghost).
- **Professional title (Dec 2026, Walaa's wording):** "3D Product Visualization & Technical Animation Specialist with Industrial Design and Mechanical Engineering expertise" — `site.jobTitle` (short) and `site.role` (full) in `src/config/site.ts`, used by schema, llms.txt, About, blog author box. Use these, don't hard-code older titles ("3D product animator & industrial designer").
- **Positioning:** "More than animation. I understand products." — industrial design background + 3D visualization + AI-assisted animation. Do not rebrand as a generic "Industrial Designer" or "AI video creator".
- **Services, in this priority order — 3D Product Animation must stay first and visually dominant:**
  1. 3D Product Animation (main): commercials, reveals, feature animations, exploded views, mechanism animations, social-media videos, launch videos.
  2. Product Visualization: hero renders, marketing visuals, e-commerce images, launch visuals, lifestyle visualization.
  3. Product & Industrial Design (secondary): product development and 3D/CAD support.
- **Process (5 steps):** Brief → Concept → Production → Review → Delivery.
- **Selected work:** keep it to ~5–6 strong projects, not 20.
- **CTA everywhere:** "Have a product you want to bring to life? Let's create something remarkable." → Start a Project.
- **Contact form fields:** Name, Company, Email, Product, Package (from `pricing.ts`), CAD file?, What do you need?, Approx. video length, Deadline, Budget range, Upload/reference link (+ message). Pricing cards link to `/contact/?package=<id>` (`packageId()`), which pre-selects the package, ticks its service and picks the matching budget range.
- **Client names are NOT to be published** (no permission). Use generic product titles (e.g. "Surgical Operating Table", not the brand). Avoid posters/thumbnails where a client logo dominates the frame.
- Languages: **English + Arabic** (Modern Standard Arabic, Dec 2026). The **blog stays English-only** (Walaa's decision). Do not invent testimonials, client logos, statistics or awards.

## Arabic version (i18n, Dec 2026)

- English at the root, Arabic under **`/ar/`** with the same slugs. `src/pages/ar/*` are thin wrappers that render the English page component; each page/component reads `getLang(Astro.url)` (`src/i18n/index.ts`) and picks text from a local `T` dict (`ar ? {...} : {...}`) or from `src/i18n/ui.ts` (shared nav/footer/CTA strings).
- Data overlays: `src/data/*.ar.ts` + helpers `servicesIn`, `pricingTabsIn`, `calcPricesIn`, `promoIn`, `projectsIn`/`getProjectIn`, `galleryIn`, `industriesIn`/`getIndustryIn`. **When adding/changing English text or data, add the Arabic too** (dynamic routes: also add the slug to the `/ar/` wrapper's getStaticPaths source — they read the same data arrays).
- `src/middleware.ts` rewrites root-relative links in Arabic HTML to `/ar/…` (skips assets, `/blog/…`, sitemap, llms, rss). Write `/~en/…` for a link that must stay English. Links set by JS are not rewritten — prefix with `/ar` yourself.
- RTL: `<html lang="ar" dir="rtl">`, Cairo font (Fontsource), use logical Tailwind classes (`ms-/me-/ps-/pe-/start-/end-`, `border-s`); `.arrow` icons flip; `.ltr` for emails/phones/numbers; carousels, sliders and lightboxes are `dir="ltr"`.
- Header has an EN/عربي switch; BaseLayout outputs hreflang en/ar/x-default; the sitemap has i18n alternates. Pages without a translation (the blog) pass `noTranslation` (no hreflang; switch goes to the other home page). On Arabic pages `getPosts('ar')` returns [] so blog sections hide.
- Contact form in Arabic keeps English option values and adds a hidden `language` field, so Walaa's inquiry emails stay English. Legal pages: Arabic bodies in `src/components/legal/*Ar.astro` (translations; the English text prevails) — keep them in step with the English.

## Stack

- **Astro 7** (static output) + **Tailwind CSS v4** via `@tailwindcss/vite` (no tailwind.config — tokens live in `src/styles/global.css` `@theme`).
- Fonts self-hosted via Fontsource: **Jost Variable** (display), **Inter Variable** (body).
- `@astrojs/sitemap` for `sitemap-index.xml`; `src/pages/robots.txt.ts` generates robots.txt.
- Contact form posts to **FormSubmit.co** (free, no account) → emails `site.formTarget` (contact@walaa3d.studio, or the private alias FormSubmit sends after activation). JS path uses the `/ajax/` JSON endpoint, then redirects to `/thank-you/`; no-JS fallback posts the form with `_next`. Auto-reply to the client is set via `_autoresponse`.
- Node ≥ 22.12. Path alias `@/*` → `src/*`.

## Commands

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs dist/
npm run preview
node scripts/process-video.mjs <input.mp4> <name> [posterSec] [loopStartSec] [loopDurSec]
node scripts/make-icons.mjs   # re-rasterize PNG icons from public/brand/mark.svg
npm run offline               # build + share/offline/ copy that opens from disk (for sending as a zip)
```

## Hosting & domain

- **Live:** https://walaa3d.studio — domain registered at Namecheap, nameservers + DNS on Cloudflare (Walaa's account), site on GitHub Pages.
- **Repo:** https://github.com/wramadandesign-code/walaa3d-website — every push to `main` builds and deploys via `.github/workflows/deploy.yml` (Pages source = GitHub Actions, custom domain walaa3d.studio, `public/CNAME`).
- DNS (Cloudflare): apex A → 185.199.108–111.153, `www` CNAME → wramadandesign-code.github.io. Keep records **DNS only** (grey cloud) so GitHub can issue/renew the HTTPS certificate.
- *.netlify.app is blocked on Walaa's ISP — don't use Netlify.
- **Email:** contact@walaa3d.studio — *receiving* via Cloudflare Email Routing (rule → wramadan.design@gmail.com; MX route1-3.mx.cloudflare.net + DKIM `cf2024-1._domainkey`); *sending* via Gmail "Send mail as" through smtp.gmail.com:587 (app password). SPF: `v=spf1 include:_spf.mx.cloudflare.net include:_spf.google.com ~all`; DMARC `_dmarc` is `p=none` (keep it — Gmail-relayed mail isn't DKIM-aligned for walaa3d.studio, so a stricter policy would reject it).
- **Google Search Console:** Domain property `walaa3d.studio` (wramadan.design@gmail.com), verified by the `google-site-verification=…` TXT record in Cloudflare — never delete it. Sitemap `https://walaa3d.studio/sitemap-index.xml` submitted.
- **Google Analytics 4:** account "Walaa 3D Animation", property "walaa3d.studio" (Egypt time, USD), web stream "Walaa 3D website", Measurement ID `G-ZDJVYQ1BJS` (`site.gaId`). The tag loads only in production builds (BaseLayout). Leads are tracked as `generate_lead` with `method` = contact_form | whatsapp | phone | email (ContactForm.astro + scripts/site.ts) — `generate_lead` is marked as a key event in GA.
- **Phone/WhatsApp:** +20 155 233 0060 (`site.contact.phone` / `whatsapp` in `src/config/site.ts`); floating WhatsApp button = `src/components/WhatsAppFab.astro`.
- Base-path support is kept for sub-path hosts: keep writing root-relative links in source (`/work/`, `/media/…`) — `scripts/base-path-links.mjs` prefixes them only when `base` ≠ `/`. For absolute URLs (canonical, OG, JSON-LD) use `abs()` / `originOf()` from `src/config/urls.ts`, never `Astro.site` directly.

## Structure

```
src/config/site.ts        brand, SEO defaults, contact + social (TODO placeholders), Web3Forms key, nav
src/data/projects.ts      portfolio projects (single source of truth for /work and cards)
src/data/services.ts      services, process steps, FAQs
src/data/pricing.ts       /pricing/ packages, add-ons, pricing FAQs + quote-calculator rates (edit prices here only)
src/layouts/BaseLayout    <head> SEO: title template, canonical, OG/Twitter, JSON-LD (ProfessionalService, Person, Breadcrumbs + per-page schema)
src/components/           Header, Footer, Logo, Icon, VideoLoop, ProjectCard, SectionHeader, CtaBand, Faq, ContactForm
src/pages/                index, work/, work/[slug], services/, services/[slug], about, contact, thank-you (noindex), 404
src/scripts/site.ts       header scroll state, mobile menu, scroll reveal, play-videos-only-when-visible
public/media/video|posters   optimized media (see below)
public/brand/             logo.svg, mark.svg, mark-512.png
source-media/             original WhatsApp videos + brief (git-ignored, never deployed)
```

## Blog & AI-search (GEO)

- Posts: `src/content/blog/<slug>.md` (content collection in `src/content.config.ts`). Frontmatter: title, seoTitle (keep total <title> ≤ 60), description (120–165), **summary** (answer-first, 1–2 sentences), cover (media name), takeaways[], faqs[], related[] (project slugs). The page renders TOC, takeaways, FAQ + BlogPosting/FAQPage JSON-LD automatically; RSS at `/rss.xml`; latest 2 posts show on the homepage.
- **Blog topics column** (Dec 2026, like pixready.com/blog): `/blog/` and `/blog/topic/<slug>/` use `BlogListing.astro` = `BlogTopics.astro` (sticky vertical topic list on desktop, scrolling pills on mobile, with post counts) + the post grid. Topics are the post `category` values mapped to labels/slugs/intros in `blogTopics` (`src/lib/blog.ts`): Guides → 3D Animation Guides, Design → Industrial Design, Marketing → Product Marketing, Process → Process & Workflow, Industries → Industry Applications. A topic shows (and gets its page) once it has a post. Adding a new category means updating `blogTopics` and `CATEGORIES` in `scripts/validate-post.mjs`.
- Writing rules: target one main keyword per post; open with a direct definition/answer; question-style H2s; internal links to services, projects and /contact/; no invented statistics, clients or prices.
- **"Ask AI about Walaa 3D"** (`src/components/AskAI.astro`, in the footer under "Follow the work"): ChatGPT, Perplexity, Gemini (Google AI Mode, `udm=50`) and Claude icons that open each assistant with a ready question about the studio pointing to the site and /llms.txt. The prompt uses `site.role`; icons are simplified inline SVGs.
- AI assistants: `/llms.txt` + `/llms-full.txt` are generated from site data (`src/lib/llms.ts`) — update data, not the files. `robots.txt` explicitly allows AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended…). Business/Person JSON-LD (address, contactPoint, services catalog, sameAs) lives in BaseLayout; About page has a "Quick facts" block — keep it factual.

## Automated blog (daily, no manual approval)

- **Since Dec 2026: a daily scheduled Claude task** writes one post per day following `automation/daily-blog.md` (topic from `content/backlog.json` → write post → `scripts/validate-post.mjs` + build → push branch `autopost/<slug>`). The GitHub gate below validates, builds, merges and deploys. Topics alternate design (category `Design`) and animation/marketing; add more to the backlog when fewer than ~10 remain. To change the writing rules, edit the playbook (and `validate-post.mjs` for hard rules).
- The old n8n writer below **stopped publishing after 14 Oct 2026** (last post); cause unknown (no SSH access from Walaa's PC in Dec 2026; likely the free AI models/keys). If it is ever revived, disable one of the two writers so posts aren't doubled.

- **n8n workflow (stopped)** `WALAA3D-01: blog autopost (Mon/Wed/Fri)` (id `Walaa3dBlogAuto1`) on the Oracle server (`ubuntu@80.225.65.148 -p 2222`, n8n in Docker at n8n.alsakronline.com). Runs Mon/Wed/Fri 09:00 Africa/Cairo. Source of truth: `automation/n8n/build-workflow.mjs` → `node automation/n8n/build-workflow.mjs` → copy JSON to the server → `docker exec n8n n8n import:workflow --input=/home/node/.n8n-files/walaa3d/workflow.json`.
- Flow: pick first topic in `content/backlog.json` not yet in `src/content/blog/` → AI writes JSON (OpenRouter free models via `OpenRouter API` credential: nemotron-3-super-120b → gemma-4-31b → glm-5.2; fallback Gemini 2.5 Flash via `Google Gemini(PaLM) Api account`) → workflow validates (same rules as `scripts/validate-post.mjs`), asks the AI to fix once if needed → assembles frontmatter itself → writes `/home/node/.n8n-files/walaa3d/outbox/<slug>.md` → waits 12 min → checks the live URL → Telegram (chat 1896671921) ✅ published / ⚠️ not live / ❌ failed / queue empty.
- **Publisher** `/home/ubuntu/walaa3d-autopost/publish.sh` (cron every 2 min, log `publish.log`) pushes outbox files to branch `autopost/<slug>` with a repo **deploy key** (`~/walaa3d-autopost/deploy_key`, never leaves the server; GitHub key title "Oracle n8n autopost (walaa3d)").
- **GitHub gate** `.github/workflows/autopost.yml`: branch may only touch `src/content/blog/*.md` → `validate-post.mjs` → full build → rebase/merge into main → delete branch → `gh workflow run deploy.yml`. Failures leave the branch for inspection and nothing goes live. `deploy.yml` also validates all posts on every deploy.
- To add topics: append to `content/backlog.json` (unique slug + keyword; allowed covers/related listed in its `_readme`). Telegram warns when the queue is empty; it reports how many topics remain after each post.
- Note (Oct 2026): the server's Anthropic (`CLAUDE_KEY`/`CLAUDE_HEADER_AUTH`) and Gemini keys had **no credit**; once topped up, Gemini is used automatically as fallback — or reorder `llmChain` to make it primary.
- Manual extra post: run the workflow's "Run now (manual)" trigger in n8n, or on the server `docker exec -e N8N_RUNNERS_BROKER_PORT=5689 -e N8N_PORT=5699 n8n n8n execute --id=Walaa3dBlogAuto1`.

## Design system

- Colours (Tailwind names): `canvas` #ECECEA page bg · `surface` #F6F6F4 cards · `mist` alt sections · `line` borders · `ink` #151515 text · `ink-soft` secondary text · `ink-faint` meta (large text only) · `night` video frames · `gold` #DCC28A buttons · `gold-light` hover · `gold-pale` tints · `gold-deep` #8C6D33 for gold **text** on light backgrounds (AA contrast). Never put `gold` text on `canvas`.
- Buttons: `btn btn-gold` (primary), `btn btn-ghost` (secondary). Always include both classes.
- Section rhythm: `container-x` wrapper, `py-24 sm:py-32`, eyebrow (`.eyebrow`) → Jost heading → `.prose-body`.
- **Render filmstrip** `src/components/Gallery3D.astro` (homepage, between Selected work and Services; redesigned Dec 2026 from a 3D ring to a dark looping filmstrip at Walaa's choice): data in `src/data/gallery.ts`, images `public/media/gallery/<slug>.webp` + `<slug>-card.webp` (420×560), originals in `source-media/stills/`. Near-black rounded band with gold spotlight; scroll-snap strip rendered 3× (outer copies are aria-hidden clones) so it loops endlessly; centre card grows with a gold edge and sides fade, ← → buttons + counter + progress bar, caption with project name and "View project", mouse drag, arrow keys, lightbox. No JS → plain scroll row. Never add stills where a client logo dominates.
- Mouse effects (desktop mouse only, off with reduced motion): custom gold ring cursor + dot (the gold trail canvas was removed Dec 2026 at Walaa's request), magnetic `.btn`s (`data-magnetic="0"` disables), hover labels via `data-cursor="View"` (ProjectCard) / `"Read"` (PostCard), **3D tilt** with light glare via `data-tilt` (max angle, default 8°; on ProjectCard frames and PostCard images at 6°; not on the render filmstrip). Code: end of `src/scripts/site.ts`; markup in BaseLayout; CSS end of global.css.
- Motion: add `data-reveal` (optional `style="--reveal-delay:120ms"`) for scroll reveal. The first section of each page animates with pure CSS so above-the-fold content never waits for JS. Respect `prefers-reduced-motion` (already global).
- Rounded, soft cards (`rounded-[1.5rem]`, `ring-1 ring-line`); the primary service card is the one dark (`bg-ink`) element.

## Pricing page

- **PRICES ARE HIDDEN since 28 Dec 2026** (Walaa's request, until they ask to make them public). Switch: `showPrices` in `src/data/pricing.ts`. While `false`: no numbers, discount, badge or calculator anywhere (incl. JSON-LD, llms.txt, contact form, terms); `/pricing/` lists packages without prices and is labelled "Packages"; `/quote/` is a "Request a quote" page; the homepage calculator section is gone. Set to `true` to restore everything described below, and check `promo` first (the 40% offer ends 31 Dec 2026). Never write a price outside a `showPrices` check. The budget-range field in the contact form stays (it is the client's budget).

- `/pricing/` (`src/pages/pricing.astro`, in the main nav): package cards with service tabs (`PricingTables.astro`, CSS-only radio tabs, the "Most popular" card is the dark one) → add-ons → instant quote calculator (`QuoteCalculator.astro`, sends the estimate via WhatsApp / email, counted as GA leads by `site.ts`) → pricing FAQ → CTA. OfferCatalog + FAQPage JSON-LD.
- The calculator also appears on the homepage (after the intro statement) and on its own shareable page **`/quote/`** (`src/pages/quote.astro`) — the link Walaa sends to clients. Only one `QuoteCalculator` per page (it uses a fixed id).
- **Time-limited offer:** `promo` in `src/data/pricing.ts` (Dec 2026: "End-of-year offer", 40% off until 31 Dec 2026, at Walaa's request; raised from 30% on 11 Dec). While it runs, the pricing cards show the sale price with the regular one struck through (`salePrice()`, rounded to $10), the pricing page has a banner, the calculator adds an "Offer" discount line (also in the WhatsApp/email quote text), llms.txt mentions it, and `PromoBadge.astro` shows a small dismissible badge bottom-left on every page except /pricing/. After `ends`, an inline script in BaseLayout adds `.promo-over` so it disappears in the browser at once (cards fall back to `[data-promo-alt]` regular prices); the next build removes it completely. For a new offer, edit `promo`; set it to `null` to switch off. JSON-LD offers keep the regular prices.
- All numbers live in `src/data/pricing.ts` (`pricingTabs`, `addOns`, `calcPrices`); llms.txt reads them too. Keep package prices and calculator rates consistent. Pricing promise: starting prices, fixed quote in 24–48 h, **no upfront payment or deposit**.

## Legal pages

- `/privacy/` and `/terms/` (`src/pages/privacy.astro`, `terms.astro`, shared `src/layouts/LegalLayout.astro`), linked in the footer bottom bar, under the contact form, in the pricing note and calculator fine print.
- Keep them in sync with reality: if a service provider is added/removed (FormSubmit, GA4, Cloudflare, GitHub Pages, Gmail) update the privacy "sharing" list; if pricing/payment/revision rules change, update the terms. Bump "Last updated" on any change. Drafts written Dec 2026 — not lawyer-reviewed.

## Media pipeline

For every video `name` the site expects:
`public/media/video/<name>.mp4` (full, with controls on project pages), `<name>-loop.webm` + `<name>-loop.mp4` (muted ≤15 s previews, ≤960 px), `public/media/posters/<name>.webp` + `.jpg`.

- Generate all of them with `scripts/process-video.mjs`. ffmpeg is installed via winget (Gyan.FFmpeg); if not on PATH, set `FFMPEG` to `%LOCALAPPDATA%\Microsoft\WinGet\Packages\Gyan.FFmpeg_*\ffmpeg-*\bin\ffmpeg.exe`.
- Loop videos use `preload="none"` + poster and only play while on screen — keep it that way for performance.
- **To swap in HQ renders:** run the script with the same `name` to overwrite, then update `width/height/duration` in `projects.ts`. Pick a poster time without a dominant client logo.
- Current media names → project: `cleaning-robot` (21:9) + `cleaning-robot-vertical` → Autonomous Cleaning Robot · `service-robot` → Hospitality Service Robot · `handheld-device` → Smart Pressure Sensor · `reception-robot` → Retail Assistant Robot · `operating-table` → Surgical Operating Table · `water-heater` → Electric Water Heater · `hotel-delivery-robot` → Hotel Room-Delivery Robot (720×1280 source) · `jewelry-diamond-ring`, `jewelry-pearl-necklace`, `jewelry-halo-ring-sparkle`, `jewelry-gold-bracelet`, `jewelry-pear-ring` (720p source) → Gold Jewelry Collection (project 08, client work; the diamond-ring video shows the client's engraved brand name at ~7–10 s — Walaa confirmed permission to show it, Dec 2026; still don't name the brand in text) · `earbuds-exploded-view` → Wireless Earbuds (project 09, Walaa's **personal concept**; the design resembles a well-known brand's earbuds — always call it a concept and never name the brand or product line in text) · `smartwatch-exploded-view` → Smartwatch (project 10, presented as a personal concept by default — not confirmed by Walaa; switch to client work if confirmed).
- **Industrial design credit:** Walaa also did the industrial design (not only the animation) of projects 01 Cleaning Robot, 02 Service Robot, 03 Smart Sensor, 04 Retail Robot and 07 Hotel Delivery Robot (confirmed Dec 2026). They carry `industrialDesign: true` in `projects.ts`, which adds the "+ Industrial design" card badge, both services on the project page, and lists them on the Product & Industrial Design service page. Set it on any future project Walaa also designed. Project 06 Water Heater has `mechanicalDesign: true` instead (Walaa did its mechanical design; badge "+ Mechanical design"). Both flags go through `designCredit()` / `fullType()` in `projects.ts`.
- **Behind the design:** `process` in `projects.ts` lists screens from Walaa's own design files (Rhino, KeyShot, sketches), taken from their Behance (behance.net/walaaramadan) and stored in `public/media/process/<name>.webp` (max 1400 px wide) plus `<name>-thumb.webp` (480×360 crop). They show as small thumbnails in a "Behind the design" section on the project page (click → lightbox with arrows/swipe) and go into `/sitemap-media.xml`. Behance mapping: MOV Scrubber = Cleaning Robot, Gusto = Service Robot, Lomi = Retail Robot, AstraServe = Hotel Delivery Robot, Smart pressure sensor = Smart Sensor. Water Heater (Behance: New Atlantic Water Heater) has no CAD screens; its section uses photos of Walaa's prototypes and the actual production line, with a custom `processIntro`.

## Industries, agencies & content-ready features (Dec 2026)

- **Industry pages** `/industries/` + `/industries/<slug>/` from `src/data/industries.ts` (Robotics, Medical Devices, Consumer Electronics, Home Appliances, Jewelry). Only add an industry that has real projects. Each page: hero loop (or `heroGrid` of portrait loops — robotics uses three robot films because the cleaning-robot frame shows the client logo), use cases, related projects, why-me points, services + process, FAQ (FAQPage schema). Linked from the main nav ("Industries"), footer, project pages ("More … work" under Industry, via `industriesFor()`), About industry pills, Services page and llms.txt.
- **Agencies page** `/3d-animation-for-agencies/` (white-label partner, NDA, unbranded delivery). Linked from Services page, footer and llms.txt. No invented discounts or clients.
- **Header:** with 7 nav items the "Start a Project" button is hidden between md and 1180px (it overflowed at ~800–1100px).
- **Ready for Walaa's content (hidden until data exists):**
  - CAD → render slider: `compare` on a project in projects.ts + images in `public/media/compare/` (same camera, same size: e.g. KeyShot clay/wireframe and final, or a Rhino viewport capture matched to the render). Component `CompareSlider.astro`; shows in an "Explore the product" section on the project page.
  - 360° spin: `spin: { name, frames, width, height }` + frames `public/media/spin/<name>/01.webp…NN.webp` (36 frames = 10° steps, ~1200 px, same background). Component `Spin360.astro`.
  - Testimonials: `src/data/testimonials.ts` (real quotes only, role + industry + country, no names unless allowed). `Testimonials.astro` on homepage + About.

## Adding a project

1. Process the video(s) with the script.
2. Add an entry to `projects` in `src/data/projects.ts` (unique `slug` with keywords, `number`, `seoTitle`/`seoDescription`, challenge/approach/result, `media`). The detail page, sitemap, cards and VideoObject schema are generated automatically.
3. Homepage "Selected work" layout is hand-placed in `src/pages/index.astro`; `/work/` order is set by the `order` array in `src/pages/work/index.astro`.

## SEO rules

- One `<h1>` per page; titles ≤ 60 chars via `title` prop (template adds "| Walaa 3D Animation"), descriptions 140–160 chars.
- Keyword-rich slugs (`/work/…-animation/`, `/services/3d-product-animation/`). Target terms: 3D product animation, product visualization, product commercial, exploded view animation, mechanism animation, product launch video, 3D rendering.
- Every video has a poster, `aria-label`, and VideoObject JSON-LD on its project page. Set `uploadDate` on new projects in projects.ts (date first published on the site; default 2026-09-28).
- **Media sitemap** `/sitemap-media.xml` (src/pages/sitemap-media.xml.ts) lists every project video (Google video extension) and every gallery render (image extension); built from projects.ts + gallery.ts, listed in robots.txt. Submit it in Google Search Console next to sitemap-index.xml.
- Homepage has `ImageGallery` JSON-LD for the renders. The filmstrip's loop copies are created by JS (HTML contains each render once, with alt text) — keep it that way.
- Project pages: "Related projects" (same kind of animation first) + a link to the matching blog guide, service and pricing. Service pages: auto-generated "How much does … cost?" FAQ from pricing.ts + a Guides section. Internal linking between work ↔ services ↔ blog ↔ pricing is deliberate — keep it when adding pages.
- `PUBLIC_SITE_URL` (default https://walaa3d.studio, also set in the deploy workflow) drives `site` + `base`, canonical/OG/JSON-LD and the sitemap.

## Open TODOs (need input from Walaa)

- Social profiles (Instagram, TikTok, YouTube, LinkedIn, Behance, Pinterest) are set in `site.social` (all used in JSON-LD sameAs / llms.txt). Since Dec 2026 only **LinkedIn + Instagram** are shown as icons (`site.socialButtons`) via `SocialLinks.astro` (header from xl ≥1280px; mobile menu + footer always).
- Logo files (portrait is in `public/media/about/walaa-ramadan.*`, original in `source-media/founder.jpeg`).
- HQ renders are in `source-media/HQ/` (AI-upscaled). Full videos are capped at 1920px long side, loops at 1600px.
- Verify project descriptions, timelines ("1–3 weeks", "24–48 h quote") and budget ranges (USD) in the form.
- Google Business Profile (needs Walaa to verify in person) + Bing Webmaster Tools (can import from Search Console).
