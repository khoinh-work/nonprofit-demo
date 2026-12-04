# Lantern Bridge Community Fund — demo website

A six-page sample website for a **fictional** nonprofit, built as a portfolio piece for small
organization sites (nonprofits, charities, community groups, local services).

**Live demo:** https://khoinh-work.github.io/nonprofit-demo/

![Home page on desktop](docs/screenshots/home-desktop.png)

> Lantern Bridge Community Fund does not exist. Names, figures, contact details and the testimonial are
> illustrative. The donate page takes no payment and the forms send nothing.

## What is in it

| Page | Highlights |
|---|---|
| Home | Night-sky hero with floating lanterns and a lit bridge, impact numbers, featured programs, a pinned "how a family gets across" story, testimonial (marked as an example), closing call to action |
| About us | Story, mission, vision, values, four team cards with illustrated avatars |
| Programs & services | Six program cards with photo, description, schedule and people supported |
| Get involved | Volunteer / Partner / Fundraise, volunteer sign-up form (demo) |
| Donate | One-time or monthly, $25 / $50 / $100 / other, live "your gift provides…" panel, FAQ. The button opens a "Demo only" notice |
| Contact | Fictional contact details, contact form (demo), illustrated map (no third-party embed) |

Also: responsive from 375px up with a hamburger menu, keyboard-friendly with visible focus, WCAG AA
contrast, per-page titles and descriptions, Open Graph tags, `sitemap-index.xml`, `robots.txt`, favicon.

## Stack

- [Astro](https://astro.build/) 7 — static output, no server, no client framework
- Plain CSS driven by design tokens (`DESIGN.md` → `src/styles/tokens.css`)
- A few hundred lines of vanilla JavaScript for the menu, forms and donate panel
- [GSAP](https://gsap.com/) + ScrollTrigger for scroll motion, fetched on the visitor's first interaction
  and skipped entirely under `prefers-reduced-motion`
- Self-hosted variable fonts: Fraunces and Plus Jakarta Sans (SIL Open Font License)
- Images optimized to WebP at build time by Astro

## Run it locally

Requires Node.js 22.22 or newer. Astro is pinned to 7.4.1, the newest release that runs on Node 22.22–22.23.3;
on Node 22.23.4 or later you can move to the latest with `npm install astro@latest`.

```bash
npm install
npm run dev        # http://localhost:4321/nonprofit-demo/
npm run build      # static site in dist/
npm run preview    # serve dist/ at http://localhost:4321/nonprofit-demo/
```

Add `?motion=off` to any URL to see the page with scroll motion switched off (handy for full-page
screenshots).

## Deploy to GitHub Pages

The repository includes `.github/workflows/deploy.yml`.

1. Push the repository to GitHub as `khoinh-work/nonprofit-demo`.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow by hand). The site is published at
   `https://khoinh-work.github.io/nonprofit-demo/`.

Deploying under a different account, repository name or custom domain? Change `site` and `base` in
`astro.config.mjs` and the `Sitemap:` line in `public/robots.txt`. Nothing else hard-codes the path.

## Project layout

```
DESIGN.md              design system: colours, type, shapes, components, rationale
src/styles/tokens.css  generated from DESIGN.md — do not edit by hand
src/styles/global.css  all component styles, reading the tokens
src/layouts/           page shell: head, SEO tags, header, footer
src/components/        header, footer, lanterns, bridge scene, avatars
src/pages/             the six pages
src/data/site.js       navigation, programs, team, gift amounts
src/scripts/           menu + forms + donate panel, and scroll motion
public/                favicon, robots.txt, Open Graph image
docs/screenshots/      desktop and mobile screenshots of the home page
```

## Image credits

Photos are from [Pexels](https://www.pexels.com/) and used under the
[Pexels License](https://www.pexels.com/license/) (free to use, attribution not required).

| File | Used for | Source |
|---|---|---|
| `food-support.jpg` | Food Support | [Volunteers Packing Fresh Food Supplies in Boxes](https://www.pexels.com/photo/bread-vegetables-faceless-fruits-6591151/) |
| `tutoring.jpg` | After-School Tutoring | [Crop woman teaching girl to write in notebook at home](https://www.pexels.com/photo/crop-woman-teaching-girl-to-write-in-notebook-at-home-4173333/) — Gustavo Fring |
| `senior-care.jpg` | Senior Care Visits | [Elderly Care at Home: Generational Connection](https://www.pexels.com/photo/elderly-care-at-home-generational-connection-29373893/) — Jsme MILA |
| `job-skills.jpg` | Job Skills Workshops | [A Man Teach a Group of Elderly to Use a Laptop](https://www.pexels.com/photo/a-man-teach-a-group-of-elderly-to-use-a-laptop-7983552/) — Kampus Production |
| `garden.jpg` | Community Garden | [Person Planting on the Garden](https://www.pexels.com/photo/person-planting-on-the-garden-7728869/) — Greta Hoffman |
| `clothing.jpg` | Winter Clothing Closet | [Volunteers Packing Clothes](https://www.pexels.com/photo/volunteers-packing-clothes-6995047/) — Julia M Cameron |
| `volunteers.jpg` | About us | [People Donating Goods](https://www.pexels.com/photo/people-donating-goods-6646952/) — RDNE Stock project |

The people in these photos have no connection to this fictional organization. All other artwork —
lanterns, bridge, map, team avatars, icons, favicon — is original SVG drawn for this project.

## Credits

Demo website — fictional organization. Built by Khoi Nguyen Huy.
