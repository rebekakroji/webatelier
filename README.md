# WEBATELIER

Studio website — React + Vite, Tailwind CSS v4, Framer Motion, Lucide.

```bash
npm install
npm run dev     # local dev server
npm run build   # production build in /dist
```

## Editing content
- `src/site.js` — nav links, contact email, social URLs
- `src/components/*` — one file per section (Hero, Services, Approach, WhyUs, Projects, Contact, Footer)
- `src/components/Projects.jsx` — add `href` / `image` per project (place images in `/public`)
- `src/components/Contact.jsx` — `onSubmit` has a TODO to connect a form backend
- Design tokens (colors, fonts) live in `@theme` in `src/index.css`
