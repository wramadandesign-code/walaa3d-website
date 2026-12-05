# Daily blog post — playbook for the scheduled writer

A scheduled Claude task runs this **once a day** to publish one new article on
https://walaa3d.studio/blog/. Follow every step. If any step fails and you cannot fix it
within the rules, stop and publish nothing; a missed day is fine, a bad post is not.

## 1. Get up to date

```sh
git checkout main && git pull origin main
npm ci
```

## 2. Pick the topic

- Open `content/backlog.json`. Take the **first** topic whose `slug` has no file in `src/content/blog/`.
- If every topic is already published, stop and report "backlog empty" (add topics first; never invent a duplicate keyword).
- Use the topic's `title`, `keyword`, `angle`, `category`, `cover` and `related` as given.

## 3. Write `src/content/blog/<slug>.md`

Read 1–2 existing posts in `src/content/blog/` first and match their structure, tone and depth
(e.g. `what-is-3d-product-animation.md`). Then write a completely new article.

**Who it's for:** marketing managers, founders, product designers and engineering teams.
**Voice:** Walaa Ramadan, a 3D product animator with an industrial-design background, based in
Cairo and working remotely worldwide. Expert, practical and specific; clear international English,
short paragraphs, no fluff, no hype.

**What the studio offers** (mention only these): 3D product animation (commercials, reveals, feature
animations, exploded views, mechanism animations, social-media and launch videos); product
visualization (hero, e-commerce, marketing and lifestyle renders); product & industrial design support
(concepts, 3D/CAD support). Process: Brief → Concept → Production → Review → Delivery. Accepts CAD
(STEP, IGES, SolidWorks, Rhino, OBJ, FBX) or photos/sketches; no physical sample needed. Delivers MP4
in 16:9, 9:16, 1:1, 4:5 up to 4K plus stills. A typical 15–30 s animation takes about 1–3 weeks.

**Design topics** (category `Design`): write as an industrial designer explaining the subject properly
(process, principles, trade-offs, mistakes), then show naturally where 3D renders/animation help.
Link `/services/product-industrial-design/` as the main service link, plus the animation or
visualization service where relevant.

### Frontmatter (all fields required unless marked)

```yaml
---
title: '<topic title, ≤ 70 chars, contains the keyword>'
seoTitle: '<≤ 40 chars short tab title>'
description: '<130–160 chars meta description>'
summary: '<1–2 sentences, 150–350 chars, a direct quotable answer>'
pubDate: <today, YYYY-MM-DD, Africa/Cairo>
category: '<topic category>'
tags: ['<4–6 short keyword phrases>']
cover: '<topic cover>'
coverAlt: '<40–120 chars describing that poster image>'
takeaways:
  - '<4–5 complete sentences>'
faqs:
  - q: '<question ending with ?>'
    a: '<2–4 sentences, ≥ 100 chars>'
related: [<topic related slugs, quoted>]
---
```

Use single quotes for YAML strings; write an apostrophe inside them as `''` (or use ’).
To write `coverAlt`, look at `public/media/posters/<cover>.jpg`.

### Body rules (the checker rejects violations)

1. Never mention any client or brand name (including the brands the concept projects resemble).
   Refer to past work only by its generic project name, linked to its `/work/…/` page.
2. Never state prices, ranges, budgets, currencies or currency symbols. (Linking to `/pricing/` is fine.)
3. No percentages or statistics; never cite studies, surveys, research or data; never invent facts,
   numbers, testimonials, awards or client results.
4. **No external links.** Internal links only, as `[text](/path/)`, to pages that exist: `/`, `/work/`,
   `/services/`, `/about/`, `/contact/`, `/blog/`, `/pricing/`, `/quote/`, `/work/<project>/`,
   `/services/<service>/`, `/blog/<existing post>/`. Use 4–8 internal links, including `/contact/`
   (in the conclusion), at least one related `/work/` project and the most relevant `/services/` page.
   Link to related existing articles where natural.
5. No H1. 5–9 `## ` H2 sections (question-style where natural), `### ` H3s where useful.
   The last H2 is `## Conclusion`, inviting readers to explore the service and start a project.
6. Open with one bold sentence (or two) that directly answers the main question, then one short
   paragraph saying what the article covers.
7. Body 1,300–2,000 words (hard limits 1,100–2,800). Use bullet lists; a table or `- [ ]` checklist
   only when genuinely useful.
8. Never write "guarantee", "best in the world", "#1", "number one"; never refer to yourself as an AI.
9. Never mention AR, VR, 3D viewers, configurators or interactive 3D experiences.
10. Don't repeat an existing article; each post targets its own keyword.

## 4. Check it

```sh
node scripts/validate-post.mjs src/content/blog/<slug>.md
npm run build
```

Fix anything reported and re-run until both pass. Re-read the article once for accuracy and flow.

## 5. Publish (through the GitHub gate)

Commit **only** the new post, on its own branch, and push. Never push to `main` directly.

```sh
git checkout -b autopost/<slug>
git add src/content/blog/<slug>.md
git commit -m "Autopost: <title>"
git push origin autopost/<slug>
```

`.github/workflows/autopost.yml` then re-validates the post, builds the site, merges it into `main`,
deletes the branch and deploys. It goes live about 2–3 minutes later at
`https://walaa3d.studio/blog/<slug>/`.

## 6. Report

One short line: the title, the URL, and how many unpublished topics remain in the backlog.
