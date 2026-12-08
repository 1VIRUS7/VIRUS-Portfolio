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
│   ├── coursework/digital-forensics/   Digital Forensics course activity files
│   ├── fonts/                     Martian Mono + IBM Plex Sans (SIL OFL)
│   └── img/favicon.svg
└── README.md
```

## Where to edit things

| What | Where |
| --- | --- |
| Email, CV path, contact form endpoint | `CONFIG` at the top of `assets/js/main.js` |
| Projects (cards and modal content, links) | `PROJECTS` in `assets/js/main.js` |
| Digital Forensics activities (Activity 1 done, 2 to 4 "Coming soon") | `#forensics` section in `index.html` (progress bar + one `.activity` per activity); files in `assets/coursework/digital-forensics/activity-N/` |
| Terminal scan lines | `SERVICES` in `assets/js/main.js` |
| Skill meter levels | `data-level` on each `.meter` in `index.html` (0 to 10) |
| Colours for dark and light themes | `:root` / `[data-theme="light"]` in `assets/css/style.css` |
| Availability line in the hero | `.status-pill` in `index.html` |
| CV file | Replace `assets/cv/Abdelrahman-Mohamed-CV.pdf` |

To add a link to a project (GitHub repo, write-up), fill in its `links` array:

```js
links: [{ label: 'Read the write-up', href: 'https://...' }]
```

## Email and contact form

Every email link on the site opens **Gmail** in a new tab, addressed to you (no mail app needed).
The contact form validates the visitor's input, then opens Gmail with the subject and message already written; the visitor just presses Send.

To receive messages directly instead (without the visitor's Gmail):

1. Create a free form at <https://formspree.io>.
2. Paste its endpoint into `CONFIG.formEndpoint` in `main.js`, e.g. `'https://formspree.io/f/abcdwxyz'`.

## Features

- Side rail that lists each section as an open port, matching the terminal scan; becomes a slide-in menu on phones.
- Interactive terminal hero: an nmap-style scan where each open "service" jumps to a section. Try `help`, `whoami`, `ls`, `cd projects`, `cv`, `theme light`. Supports Tab completion and command history (arrow keys).
- Dark and light themes, remembered between visits.
- Scroll spy, smooth scrolling and a live Cairo clock in the rail.
- Filterable project list with accessible detail modals (native `<dialog>`).
- Segmented skill meters that fill when scrolled into view.
- Contact form with inline validation, a character counter and a spam honeypot.
- Responsive from 320px phones to wide desktops; keyboard accessible; respects reduced-motion settings.
