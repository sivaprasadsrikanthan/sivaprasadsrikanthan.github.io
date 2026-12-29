# Sivaprasad Srikanthan - Portfolio

React and JavaScript portfolio with an editorial design, responsive layouts, dark/light themes, and seven pre-rendered pages. Content comes from the supplied resume, profile, project descriptions, and repository READMEs.

## Local development

Use Node.js 22 and pnpm 11.25.0 (the version is recorded in package.json).

```sh
pnpm install --frozen-lockfile
pnpm run dev
```

## Production build and checks

```sh
pnpm run build
pnpm run preview
pnpm exec playwright install chromium
pnpm run test:a11y
```

The build first creates browser assets, then renders the same React components into complete HTML for the home page and six case studies. React hydrates the static content to enable project filters and the theme control. The page content, navigation, and resume download remain available without JavaScript.

The build generates canonical URLs, Open Graph and Twitter metadata, JSON-LD, robots.txt, and sitemap.xml. It checks page structure, static content, internal project links, and metadata, and reports compressed JavaScript/CSS sizes. Fonts use preconnects and display=swap; the portrait has explicit dimensions and high fetch priority.

The browser audit runs axe WCAG A/AA checks on desktop/dark and mobile/light layouts for all seven pages. It also checks keyboard skip navigation, theme and filter controls, horizontal overflow, runtime/hydration errors, and content availability with JavaScript disabled. Reports include checks requiring manual review; automated tests are not a complete accessibility certification.

## Publish

Repository: https://github.com/sivaprasadsrikanthan/sivaprasadsrikanthan.github.io

GitHub Pages source: GitHub Actions. Push to main to run the build and accessibility checks before deploying to https://sivaprasadsrikanthan.github.io/ .

The downloadable resume is public/resume.pdf. Project content is in src/github-projects.js and src/project-case-details.js. Case-study routes are listed in src/project-gallery.jsx and vite.config.js.
