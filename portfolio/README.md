# Neochrismo — Portfolio (frontend)

Personal portfolio of **Oluwaniyi Adeloye (Neochrismo)**, a full-stack developer specialized in React and Node.js.

🔗 Live site: **https://neochrismo.netlify.app/**

## Features

- Responsive single-page layout with smooth-scrolling navigation
- Projects section with live-site screenshots (edit the list in `src/component/ProjectsSection.jsx`)
- Light / dark mode toggle
- Contact form with validation (Formik + Yup), sent to the Express backend in `../portfolio-server`
- AI chat assistant widget that streams replies from the backend
- SEO: meta and Open Graph tags, structured data, `sitemap.xml` and `robots.txt`

## Tech stack

React 18, Vite, Chakra UI v3, Formik, Yup, Font Awesome, React Icons. Hosted on Netlify (base directory `portfolio`).

## Getting started

```bash
cd portfolio
npm install
npm run dev       # start the dev server
npm run build     # production build in dist/
npm run lint      # run ESLint
```

### Environment variables

| Name | Purpose |
| --- | --- |
| `VITE_API_URL` | URL of the backend (used by the contact form and the AI chat) |
| `VITE_BACKEND_URL` | Optional: a different backend URL just for the AI chat |

Without them the app talks to `http://localhost:3000`.
