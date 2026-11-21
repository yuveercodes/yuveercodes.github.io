# Yuveer Mulchandani — Portfolio

A portfolio for Yuveer, built with React, Tailwind CSS, Three.js, Framer Motion, and Lucide icons. The name artwork and YM logo are supplied by Yuveer; selected project images come from `Yuveer Creative Portfolio.pdf`. Project details combine the existing LinkedIn information with Yuveer's supplied college essays. Education, academic awards, and test scores were supplied directly by Yuveer.

## Run locally

```bash
npm install
npm run dev
```

Build with `npm run build`.

## Publish at yuveercodes.github.io

The `.github/workflows/deploy.yml` workflow installs dependencies, builds the
portfolio, and publishes the `dist` directory whenever code is pushed to `main`.
The repository is `https://github.com/yuveercodes/yuveercodes.github.io`.

1. Open the repository on GitHub and select **Settings**.
2. Select **Pages** in the sidebar.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and select **Deploy portfolio to GitHub Pages**.
5. If a run has not started, select **Run workflow**, choose `main`, and run it.
   If the first run failed before Pages was enabled, open it and select
   **Re-run all jobs**.
6. Wait for both the build and deploy jobs to finish successfully.
7. Visit `https://yuveercodes.github.io/`.

Future pushes to `main` publish automatically. To edit text on GitHub, open
`src/content.json`, select the pencil icon, make your changes, and commit them.
The root Vite base path is correct for this account-level Pages repository.
The build also generates separate HTML entry points for About and each project,
so those URLs support direct links and page reloads.

## Editing the copy

All visible headings, body copy, project descriptions, and education details are in **`src/content.json`**. Search for a sentence, change the value on the right of its colon, and save. The running preview updates automatically. Keep the keys and JSON punctuation intact; use \" for a quotation mark inside a value. Project IDs are used in URLs and should remain stable.

| Content | JSON section |
| --- | --- |
| Book cover | `book` (coverLabel, hello, surname, title, subtitle, footer) |
| First inside page, headline above the artwork | `book.heading` (two lines) |
| Optional short byline above that artwork | `book.insideByline` (empty string to hide) |
| Second inside page, introduction | `book.introHeadline` and `book.rightParagraphs` |
| Readable introduction and screen-reader transcript | `book.chapters` |
| Project cards and individual pages | `projects` (same data used in both) |
| Section labels and project diagrams | `projectSection` |
| Education and scores | `education` |
| Film, work experience, and personal stories | `more` |
| Navigation and WebGL/reduced-motion fallback | `home` |
| Link and button labels | `projectPage`, `bookControls` |
| Social profile URLs | `links` |

Book layouts use a fixed canvas, so keep the first inside-page headline to two short lines and its byline to one short sentence. The second page has room for a few introduction paragraphs. Long project text and detail pages use normal HTML flow.

## Pages and presentation

The landing animation and original white book cover are retained. The first inside page uses `public/assets/1.svg`, with a headline and optional byline above its artwork. The second inside page uses `public/assets/2.svg` behind a longer introduction. The SVG paths can be changed in `book.artwork`. There is no page counter.

The book's **Read introduction** link goes to `/about/`. Every project has its own page:

- `/projects/infernoguard/`
- `/projects/neurodivergent-model/`
- `/projects/in-progress/`

All links use normal browser navigation, including back, forward, reload, and opening a new tab. There are no project or book dialogs. The production build writes an index.html entry point into each page directory, so direct links work on static hosts without a catch-all rewrite.

Projects retain the horizontal perspective scroll stack at all screen sizes. Every card has an isolated layer with its own perspective, and later cards slide over earlier cards in a stable stacking order, preventing their tilted planes from cutting through each other. Compact windows adjust card dimensions; extra-long copy can scroll inside the card. Only an explicit reduced-motion preference switches to natural-height cards. `project-layout.css` controls these layouts; `portfolio-sections.css` holds their shared appearance. `ProjectPage.jsx` and `project-page.css` hold the detail pages.

`bookGeometry.js` contains the page bend and hinge model. `bookScene.js` manages the Three.js camera, lighting, and scroll interpolation. `bookTextures.js` draws the SVG backgrounds and editable copy into canvas textures. `bookContent.js` provides timing and reads chapter data from the JSON. `Education.jsx` and `MoreAbout.jsx` render their respective sections.

## Content notes

- The source PDF is a single tall composition. Cropped images are under `public/assets/`.
- LinkedIn's public page exposes two detailed technical projects: InfernoGuard and the multi-agent AI education research project. Those are the featured technical cases.
- Education includes NUS (2026–2030), Jamnabai Narsee School, Arya Vidya Mandir, SAT, and AP scores. The school milestones and scores follow Yuveer's supplied content.
- The essay-based copy uses the user's completed activities and personal stories. School leadership is labeled ISC Representative, consistent with the established role.
- Replace or supplement the PDF crops with original project images and video links in a later iteration for sharper case studies.
