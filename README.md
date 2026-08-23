# Mohammed Saad Siddiqui — Portfolio

**Live site: [saad-ken.github.io/portfolio](https://saad-ken.github.io/portfolio/)**

## About me

I'm a QA Automation Engineer based in Navi Mumbai, India, with 3+ years of hands-on experience across manual and UI automation testing. Currently a QA Analyst at ZI Systech Pvt Ltd, where I design test plans, build automation frameworks, and wire them into CI/CD pipelines so releases ship with confidence instead of hope.

**Core skills:** Playwright, Selenium, TestNG, BDD/Cucumber, API testing (Rest Assured, Postman), Java, JavaScript, TypeScript, Git, Jenkins, Docker, Azure.

I've also been building out my web development side — React, Next.js, Tailwind CSS, HTML/CSS — and I'm currently deepening my Python skills. This site itself doubles as a demo of that: it's not just a resume online, it's a small full-stack build (Next.js, Tailwind CSS v4, Framer Motion, and a React Three Fiber 3D scene, deployed to GitHub Pages).

Reach me at [siddiquisaad973@gmail.com](mailto:siddiquisaad973@gmail.com), on [LinkedIn](https://www.linkedin.com/in/saad-mohammed-siddiqui-699b61414/), or [GitHub](https://github.com/saad-ken).

## About this repo

- **Next.js 16** (App Router, TypeScript), statically exported
- **Tailwind CSS v4** for styling
- **Framer Motion** for scroll reveals, magnetic buttons, and micro-interactions
- **React Three Fiber + drei + postprocessing** for the animated, cursor-reactive 3D hero
- **Lenis** for smooth scrolling

All content (experience, skills, projects, education, contact links) lives in one typed file, `src/lib/data.ts` — edit that to update the site without touching component code.

## Running locally

```bash
npm install
npm run dev
```

## Deploying

The live site is a static export pushed to the `gh-pages` branch (not auto-deployed via Actions):

```bash
GH_PAGES=true npm run build   # emits ./out with the /portfolio base path
```

Push the contents of `out/` to `gh-pages` to update [the live site](https://saad-ken.github.io/portfolio/).
