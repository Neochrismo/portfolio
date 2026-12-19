# Neochrismo — Portfolio

Personal portfolio of **Oluwaniyi Adeloye (Neochrismo)**, a frontend developer specialized in React.

🔗 Live site: **https://neochrismo.netlify.app/**

## Features

- Responsive single-page layout with smooth-scrolling navigation
- Projects section with live-site screenshots (edit the list in `src/component/ProjectsSection.jsx`)
- Light / dark mode toggle
- Contact form with validation (Formik + Yup), submitted to **Netlify Forms** with a spam honeypot
- Scroll-in animations (Framer Motion)
- SEO: meta and Open Graph tags, structured data, `sitemap.xml` and `robots.txt`

## Tech stack

- [React 18](https://react.dev/) + [Vite](https://vite.dev/)
- [Chakra UI v3](https://chakra-ui.com/)
- [Formik](https://formik.org/) and [Yup](https://github.com/jquense/yup)
- [Framer Motion](https://www.framer.com/motion/)
- Font Awesome and React Icons
- Hosted on [Netlify](https://www.netlify.com/)

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build in dist/
npm run preview   # preview the production build
npm run lint      # run ESLint
```

> The contact form only works on Netlify (it posts to Netlify Forms). Locally, submitting it shows the error message.

## Project structure

```
public/            images, favicon, sitemap.xml, robots.txt
src/
  App.jsx          page layout
  component/       page sections (Hero, Landing, Contact, Services, Header, Footer, Alert)
  components/      Chakra color-mode helpers
  context/         alert (pop-up) context
  Hook/            form submission hook
```

## Contact

- GitHub: [@Neochrismo](https://github.com/Neochrismo)
- LinkedIn: [neochrismo-web](https://www.linkedin.com/in/neochrismo-web-a0758319a)
- X: [@web_neochrismo](https://x.com/web_neochrismo)
