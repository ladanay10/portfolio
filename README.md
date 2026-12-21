<img src=".github/assets/hero.png" alt="First screen of the site: Andrii Ladanai, full-stack developer" width="100%">

# Andrii Ladanai · portfolio

![Next.js 16](https://img.shields.io/badge/Next.js-16-000?style=flat-square&logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-000?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-000?style=flat-square&logo=typescript&logoColor=3178C6)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-000?style=flat-square&logo=tailwindcss&logoColor=06B6D4)

This is the code of my portfolio site. I build web and mobile products end to end: React and Next.js interfaces, React Native apps, and the Node.js and NestJS APIs behind them.

## On the site

DriveMate is a trip log for Tesla drivers. Five screens from the app play one after another while a dot drives the route between them.

<img src=".github/assets/drivemate.png" alt="DriveMate tour: five app screens placed along a route on a map" width="100%">

The AI search visibility platform and the AI recruitment platform are SaaS products. Each one gets a tour through its real interface, filled with made-up data.

The language-learning platform and the HubSpot browser extension come with small demos you can use right on the page. In one you build a sentence from word tiles. In the other you change a deal's stage, and the old product's table catches up.

Below the projects are my skills, experience and contacts.

## How it's built

- One player runs all three tours on `requestAnimationFrame`. A tour starts when it scrolls into view and pauses when it leaves. Space pauses it, Tab and Enter pick a stop, and on a phone you swipe. With reduced motion turned on, nothing plays by itself.
- All text, projects and links live in `content/`. Components only render them.
- Styles are Tailwind CSS 4. Colours, the type scale, spacing and animations are tokens in `@theme` in `app/globals.css`. Each component keeps its classes in a `styles.ts` beside it and uses `cva` for variants.
- Each component has its own folder. Shared logic sits in `hooks/`, small pure functions in `lib/`.

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

`pnpm lint`, `pnpm typecheck` and `pnpm build` check the code.

## Structure

```
app/          layout, page, global styles and the Tailwind theme
components/   ui, layout, sections, projects, tours, demos
content/      the copy: person, skills, experience, projects
hooks/        tour playback, visibility, media queries
lib/          math, routes, motion, class names
constants/    shared constants
types/        shared types
public/       app screenshots and the resume
```

## Contact

ladanayandriy@gmail.com · [LinkedIn](https://www.linkedin.com/in/andriy-ladanay-09382b26b/) · [Resume (PDF)](public/Andrii-Ladanai-Resume.pdf)
