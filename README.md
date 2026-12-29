# Sivaprasad Srikanthan — Portfolio

React and JavaScript portfolio with responsive CSS, dark/light themes, semantic sections and SEO metadata. Content comes from the supplied resume and LinkedIn PDF. Inspired structurally by Swetha's portfolio; all copy is original to this profile.

## Run

Install Node.js 22 or later, then run:

```sh
npm install
npm run dev
```

Production check: `npm run build`, then `npm run preview`.

## GitHub Pages

Create a public repository named `sivaprasadsrikanthan.github.io` under sivaprasadsrikanthan, upload these files, and use `main` as the default branch. Under Settings → Pages → Build and deployment, select GitHub Actions. The included workflow publishes `dist` to https://sivaprasadsrikanthan.github.io/ after pushes to main. Never overwrite an existing portfolio repository without reviewing it first.

## Other hosting

Vercel / Netlify: build command `npm run build`, output directory `dist`. No environment variables required.

## Content updates

Edit `src/main.jsx`; appearance is in `src/style.css`. Resume is `public/resume.pdf`. TODOs intentionally remain visible where source evidence is missing: project URLs, evaluation results, internship end date, certifications and graduation date. The resume is the primary source for conflicting degree and employment information. No availability claim is made. Review the downloadable resume's phone number before public release.

Google Fonts loads DM Sans and Space Grotesk, with local system fallbacks. No analytics, database, or contact-form service is used.
