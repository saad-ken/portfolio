# Mohammed Saad Siddiqui — Portfolio

Personal portfolio site for a QA Automation Engineer, built with Next.js, Tailwind CSS, Framer Motion, and a Three.js (React Three Fiber) hero scene.

## Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4** for styling
- **Framer Motion** for scroll reveals, magnetic buttons, and micro-interactions
- **React Three Fiber + drei + postprocessing** for the animated 3D hero
- **Lenis** for smooth scrolling

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

All resume-derived content (experience, skills, projects, education, contact links) lives in one place:

```
src/lib/data.ts
```

Update that file to change copy without touching component code. The résumé PDF served by the "Download Resume" button lives at `public/Saad-Siddiqui-Resume.pdf`.

## Build

```bash
npm run build
npm run start
```
