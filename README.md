<h1 align="center">💼 Portfolio</h1>

<p align="center">
  <strong>A single-page personal portfolio site</strong> for a React Native / mobile developer,
  built with React (Create React App).
</p>

<p align="center">
  <a href="https://salil1993.netlify.app"><img alt="Live Demo" src="https://img.shields.io/badge/Live_Demo-salil1993.netlify.app-00C7B7?logo=netlify&logoColor=white"></a>
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white">
  <img alt="React Router" src="https://img.shields.io/badge/React_Router-6-CA4245?logo=reactrouter&logoColor=white">
  <img alt="Create React App" src="https://img.shields.io/badge/Create_React_App-react--scripts_5-09D3AC?logo=createreactapp&logoColor=white">
  <img alt="styled-components" src="https://img.shields.io/badge/styled--components-5-DB7093?logo=styledcomponents&logoColor=white">
</p>

## Features

- **Single-page layout** with sections: Hero, About, Skills, Featured Projects, Services, Experience and Contact.
- **Data-driven content** – bio, skills, projects, services, experience and social links all come from one file, `src/data/user.js`.
- **Legacy route redirects** – `/about`, `/projects` and `/contact` redirect to the matching section anchors on the home page.
- **SEO metadata** via `react-helmet`.
- **Optional Google Analytics (GA4)** through `react-ga4`; disabled while `TRACKING_ID` in `src/data/tracking.js` is empty.
- **Medium RSS helper** (`src/utils/mediumService.js`) for fetching articles.
- **Deployment configs** for Netlify (`netlify.toml`) and GitHub Pages (GitHub Actions workflow).

## Tech Stack

| Area | Choice |
| --- | --- |
| Framework | React 19, React Router 6 |
| Tooling | Create React App (`react-scripts` 5) |
| Styling | styled-components, plain CSS |
| Icons | Font Awesome |
| Testing | Testing Library, Jest |

## Getting Started

Prerequisites: Node.js and npm.

1. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/salil1993/portfolio.git
   cd portfolio
   npm install
   ```

2. Start the dev server (runs at http://localhost:3000):

   ```bash
   npm start
   ```

3. Build or test:

   ```bash
   npm run build   # production build into ./build
   npm test        # run tests in watch mode
   ```

To customise the site, edit `src/data/user.js` (content), `src/data/seo.js` (metadata) and `src/data/tracking.js` (analytics ID).

## Project Structure

```
public/                    Static assets, index.html, manifest, _redirects
src/
  components/portfolio/    Page sections (Hero, About, Skills, Projects, ...)
  components/              Other shared and legacy components
  data/                    Site content, SEO and tracking config
  pages/                   Route pages (homepage is the main one)
  utils/mediumService.js   Medium RSS feed helper
netlify.toml               Netlify build and SPA redirect config
.github/workflows/         GitHub Pages deploy workflow
```

## Deployment

- **Netlify** – `netlify.toml` runs `npm run build`, publishes `build`, and rewrites `/*` to `/index.html` (status 200) for SPA routing. `public/_redirects` contains the same rule. The live site is at [salil1993.netlify.app](https://salil1993.netlify.app).
- **GitHub Pages** – `.github/workflows/deploy.yml` builds the project (Node 18, `npm ci`, `npm run build`) and deploys `./build` on every push to `main` or via manual dispatch.

---

Built by **[Salil Samdarshy](https://github.com/salil1993)**
