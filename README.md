# Abdelrahman Mohamed (VIRUS) | Portfolio

A static portfolio site in plain HTML, CSS and JavaScript. No build step, no frameworks and no third-party requests (the fonts are self-hosted).

## Run it

Open `index.html` in a browser, or serve the folder locally so the CV download behaves exactly as it will online:

```bash
cd portfolio
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy

Upload the whole folder to any static host: GitHub Pages, Netlify, Cloudflare Pages or Vercel. On GitHub Pages, push the folder contents to a repository and turn on Pages for the main branch.

## Structure

```
portfolio/
├── index.html                     All page content and sections
├── assets/
│   ├── css/style.css              Design tokens (both themes), layout, components
│   ├── js/main.js                 Config, project data and all interactivity
│   ├── cv/Abdelrahman-Mohamed-CV.pdf
│   ├── fonts/                     Martian Mono + IBM Plex Sans (SIL OFL)
│   └── img/favicon.svg
└── README.md
```

## Where to edit things

| What | Where |
| --- | --- |
| Email, CV path, contact form endpoint | `CONFIG` at the top of `assets/js/main.js` |
| Projects (cards and modal content, links) | `PROJECTS` in `assets/js/main.js` |
| Terminal scan lines | `SERVICES` in `assets/js/main.js` |
| Skill bar lengths | `data-level` on each `.bar` in `index.html` (0 to 100) |
| Colours for dark and light themes | `:root` / `[data-theme="light"]` in `assets/css/style.css` |
| Availability line in the hero | `.status-pill` in `index.html` |
| CV file | Replace `assets/cv/Abdelrahman-Mohamed-CV.pdf` |

To add a link to a project (GitHub repo, write-up), fill in its `links` array:

```js
links: [{ label: 'Read the write-up', href: 'https://...' }]
```

## Contact form

Out of the box, the form validates input and then opens the visitor's email app with the message filled in.
To receive messages directly instead:

1. Create a free form at <https://formspree.io>.
2. Paste its endpoint into `CONFIG.formEndpoint` in `main.js`, e.g. `'https://formspree.io/f/abcdwxyz'`.

## Features

- Interactive terminal hero: an nmap-style scan where each open "service" jumps to a section. Try `help`, `whoami`, `ls`, `cd projects`, `cv`, `theme light`. Supports Tab completion and command history (arrow keys).
- Dark and light themes, remembered between visits.
- Sticky header with scroll spy, smooth scrolling and a full-screen mobile menu.
- Filterable project cards with accessible detail modals (native `<dialog>`).
- Skill bars that fill when scrolled into view.
- Contact form with inline validation, a character counter and a spam honeypot.
- Responsive from 320px phones to wide desktops; keyboard accessible; respects reduced-motion settings.
