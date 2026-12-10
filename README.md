# Shafayet Sadik Sowad: Academic Website

A static academic website for PhD applications (Fall 2027), built with **Astro**, **Tailwind CSS v4** and **anime.js v4**. The home page summarizes the CV and links to individual work and project pages.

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
| Jobs and individual work pages | `experience` and each job’s `work` array |
| Projects (`featured: true` gets a card; the rest go in the "Other projects" list) | `projects` |
| Skills, IELTS, leadership, awards | the matching export |

**Paper links:** each paper can have `pdf`, `code` and `dataset` URLs. Each one shows up as a PDF, Code or Dataset link under the paper.

The **Download CV** button serves `public/Shafayet_Sadik_Sowad_CV.pdf`. To update the CV, replace that file and keep the same name.

## Adding images

- **Portrait:** a photo with the background removed (transparent PNG), cut from the waist up, at `src/assets/portrait.png` (set by `photo` in `profile`). Its flat bottom edge sits on the line under the intro. Original photos go in `images/`, which is not committed.
- Work and project pages read an `images` array from their entry in `cv.ts`. Leave it empty to hide the gallery. To add images, put files in `src/assets/experience/` or `src/assets/projects/` and provide each image’s `file`, `alt`, and optional `caption`. The first project image also appears on its featured card. Use `imageSource` on a work entry to credit external images.
- Give each work or project a unique `slug` within its section. The slug sets its page URL. A project's `url` is the GitHub link on its detail page.
- **Certificates (Honors):** put the PDF or photo in `src/assets/certs/` and set `certificate` to its file name on the matching entry in `awards` (`cv.ts`). Then run `python scripts/cert-previews.py` (needs `pip install pymupdf pillow`) to make the preview images the site shows. Only the previews are published, not the original files. Sideways photos are turned upright with the `ROTATE` list in that script.
- **Talks & Workshops and PCB Designs:** photos go in `src/assets/Talks & Workshops/` (listed in `talkPhotos` in `cv.ts`) and `src/assets/pcb/<slug>/` (listed in `src/data/pcb.ts`).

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
