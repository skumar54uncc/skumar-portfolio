# Shailesh Kumar — Portfolio Website

Multi-page professional portfolio built with **Next.js 16**, **React 19**, and **Tailwind CSS 4**. Implements the full concept from `PORTFOLIO-CONCEPT.md` (in the parent folder) with light/dark themes, recruiter-focused copy, and case-study-style project pages.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm start
```

## Resume PDF

To enable the **Download PDF** button on the Resume and Contact pages, add your resume file at:

```
public/resume.pdf
```

The site will link to it as `/resume.pdf` and suggest the filename `Shailesh-Kumar-Resume.pdf` on download.

## Project structure

- **`app/`** — Routes: Home, About, Projects, Resume, Contact; dynamic project detail at `projects/[slug]`.
- **`components/`** — Header (nav + theme toggle), Footer, ThemeProvider, ProjectCard.
- **`lib/projects.ts`** — Project data and helpers; edit here to add or change projects.

## Theming

- **Light:** Polished Professional (white, dark slate, sea green, dark green, golden accents).
- **Dark:** Creative Sage (dark gray, off-white, gold, dark green, teal subtitles).

Theme choice is stored in `localStorage` and defaults to system preference on first visit.
