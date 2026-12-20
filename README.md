# Matthew Edward · Portfolio

Interactive portfolio for Matthew Edward, Tech Support & Software Developer at Xenovex Technologies (React.js, Python, GenAI/RAG). Built with **React 19, TypeScript, Vite and Framer Motion**.

The theme is a night-mode GPS map: deep navy, mint "signal" green, royal blue routes and coral pins (the coral echoes the red backdrop in Matthew's photo). Fonts: Bricolage Grotesque (headings), Manrope (body), JetBrains Mono (labels).

## Commands

```bash
npm install      # first time only
npm run dev      # local preview at http://localhost:5173
npm run build    # production build in dist/ (this is what you upload)
npm run preview  # check the production build locally
```

## What's on the page

| # | Section | What it is |
|---|---------|-----------|
| 01 | Home | Live tracking-map background (hover a vehicle to see its label), animated name, typewriter roles, framed photo with nothing placed over it |
| 02 | About | Second portrait with location and current company shown underneath, summary, quick facts and four "What I do" cards |
| 03 | Experience | Xenovex as a **live** card (Tech Support & Software Developer: software work on AED, tech support on AED and RCS), Zaalima Development, then the earlier roles marked as internships, on a route that fills as you scroll |
| 04 | Projects | Seven cards with animated drawings, newest first; click one for details, ← → to step through |
| 05 | Skills | Satellite orbit of skills; hover a skill group to light up its satellites |
| 06 | Education | Degrees and certifications |
| 07 | Contact | WhatsApp, email (with copy), LinkedIn, call, and a message box that opens WhatsApp or the mail app pre-filled |

Ways to move around: scroll, the top nav, the route rail on the right edge (desktop), **Where to?** palette (**⌘K / Ctrl K** or **/**), and number keys **1–7**. A short "signal lock" intro plays once per visit (skipped for reduced-motion users and deep links like `#projects`). A floating WhatsApp button appears after the hero.

## Where things live

```
src/data.ts                    all text: profile, contact details, roles, experience, projects, skills, education
src/components/Hero.tsx        hero, stats band, marquee
src/components/TrackingMap.tsx the animated map canvas behind the hero
src/components/About.tsx       about + services
src/components/Experience.tsx  current Xenovex card + route timeline
src/components/Projects.tsx    project cards, their SVG drawings, details modal
src/components/Skills.tsx      orbit + skill groups
src/components/Education.tsx   education + certifications
src/components/Contact.tsx     contact channels, message composer, footer
src/components/Chrome.tsx      intro, top bar, route rail, palette, cursor, WhatsApp button
src/components/ui.tsx          icons, headings, reveal/counter helpers
src/styles.css                 colours, fonts, layout
public/assets/                 matthew.jpg (hero), matthew-portrait.jpg (about)
```

## Before sharing

- **Location** is Chennai, Tamil Nadu (`profile.base` and `profile.coords` in `src/data.ts`).
- **Project dates** are the periods of the jobs they were done in. The AI Support Call Agent's start (Nov 2026) comes from its code, and the PCB project only has a year.
- **RCS** is shown as "RCS Project" without expanding the acronym. Add the full name in `src/data.ts` if you want it spelled out.
- After hosting, change `og:image` in `index.html` to the full URL of `assets/matthew.jpg` so link previews show the photo.
- The build uses relative paths (`base: "./"`), so `dist/` works on Netlify, Vercel or GitHub Pages as-is.
