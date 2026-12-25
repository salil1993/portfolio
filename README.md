# Portfolio

A single-page personal portfolio site for a React Native / mobile developer, built with React (Create React App).

## Features

- Single-page layout with sections: Hero, About, Skills, Featured Projects, Services, Experience and Contact
- All site content (bio, skills, projects, services, experience, social links) is driven from one data file, `src/data/user.js`
- Legacy routes (`/about`, `/projects`, `/contact`) redirect to the matching section anchors on the home page
- SEO metadata via `react-helmet`
- Optional Google Analytics (GA4) support through `react-ga4`; disabled while `TRACKING_ID` in `src/data/tracking.js` is empty
- Medium RSS helper (`src/utils/mediumService.js`) for fetching articles
- Deployment configs for Netlify (`netlify.toml`) and GitHub Pages (GitHub Actions workflows)

## Tech Stack

- React 19, React Router 6
- Create React App (`react-scripts` 5)
- styled-components, Font Awesome icons, plain CSS
- Testing Library / Jest

## Getting Started

Prerequisites: Node.js and npm.

```bash
git clone https://github.com/salil1993/portfolio.git
cd portfolio
npm install
npm start
```

The app runs at http://localhost:3000.

Other scripts:

```bash
npm run build   # production build into ./build
npm test        # run tests in watch mode
```

To customise the site, edit `src/data/user.js` (content), `src/data/seo.js` (metadata) and `src/data/tracking.js` (analytics ID).

## Project Structure

```
public/                    Static assets, index.html, manifest
src/
  components/portfolio/    Page sections (Hero, About, Skills, Projects, ...)
  components/              Other shared and legacy components
  data/                    Site content, SEO and tracking config
  pages/                   Route pages (homepage is the main one)
  utils/mediumService.js   Medium RSS feed helper
netlify.toml               Netlify build and SPA redirect config
.github/workflows/         GitHub Pages deploy workflows
```

## Author

Salil Samdarshy - https://github.com/salil1993
