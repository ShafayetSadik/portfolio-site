# Shafayet Sadik Sowad: Academic Website

A one-page academic website for PhD applications (Fall 2027). It has a sticky top bar that links to every section, a cut-out portrait at the top, and springy animations made with anime.js. It's built with **Astro**, **Tailwind CSS v4** and **anime.js v4**, and the site is fully static.

Live at **https://shafayetsadik.github.io/portfolio-site/**

## Editing content

All text on the site comes from one file: [`src/data/cv.ts`](src/data/cv.ts).
To make words bold, wrap them in `**double asterisks**`. They render as bold on the site.

| To change… | Edit |
|---|---|
| Name, the line under the name (`position`), bio, email, links | `profile` |
| Google Scholar / ORCID links (a link stays hidden while its value is `null`) | `profile.scholar`, `profile.orcid` |
| Research Interests cards (title + icon name from `Icon.astro`) | `focusAreas` |
| Text behind "Read more" at the top (built from `profile.bio` and `research`) | `src/components/Intro.astro` |
| Links in the top bar | `sections` (each `id` must match a section on the page) |
| Papers and the dataset | `journalPapers`, `conferencePapers`, `underReview`, `dataset` |
| Thesis and supervisor | `education.thesis` |
| Jobs | `experience` |
| Projects (`featured: true` gets a card; the rest go in the "Other projects" list) | `projects` |
| Skills, IELTS, leadership, awards | the matching export |

**Paper links:** each paper can have `pdf`, `code` and `dataset` URLs. Each one shows up as a PDF, Code or Dataset link under the paper.

The **Download CV** button serves `public/Shafayet_Sadik_Sowad_CV.pdf`. To update the CV, replace that file and keep the same name.

## Adding images

- **Portrait:** a photo with the background removed (transparent PNG), cut from the waist up, at `src/assets/portrait.png` (set by `photo` in `profile`). Its flat bottom edge sits on the line under the intro. Original photos go in `images/`, which is not committed.
- **Paper figures:** put each figure in `src/assets/papers/`, for example `src/assets/papers/dib-2026.png`. Then add `image: 'dib-2026.png'` to that paper. Until a paper has a figure, its thumbnail shows the venue name instead.
- **Project photos:** put each photo in `src/assets/projects/`, for example `src/assets/projects/mars-rover.jpg`. Then add `image: 'mars-rover.jpg'` to that project in `projects`.

Astro automatically resizes images and converts them to AVIF/WebP at build time.

## Commands

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

- `npm install` installs the dependencies. You only need it once.
- `npm run dev` starts a local preview at http://localhost:4321/portfolio-site/
- `npm run build` creates the production build in `dist/`.

## Deploying

Every push to `main` triggers `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
For this to work, the repo needs **Settings → Pages → Source** set to **GitHub Actions**.

If the repo is ever renamed to `shafayetsadik.github.io`, change `base` in `astro.config.mjs` to `'/'`. The site will then be served at the root of that domain.

## Structure

```
src/
  data/cv.ts           all content
  components/          Nav (top bar) and one component per section (Intro, Research, Publications, …)
  layouts/Base.astro   <head>, SEO and theme setup
  scripts/ui.ts        theme toggle, top-bar highlight, "Read more", "Show all" on phones, back-to-top
  scripts/motion.ts    spring animations with anime.js WAAPI (skipped when reduced motion is on)
  styles/global.css    design tokens (light/dark) and shared styles
```
