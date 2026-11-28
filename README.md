# The Hoppy Dog

Marketing site for [The Hoppy Dog](https://thehoppydog.biz/), an indoor dog park and taproom at 134 Hall Street, Suite H, Concord, NH.

## Stack

React 19, TypeScript, Vite, React Router, and Tailwind CSS.

## Scripts

```bash
npm install
npm run dev       # local dev server
npm run build     # typecheck and production build to dist/
npm run preview   # serve the production build locally
npm run lint
```

## Routes

| Path | Page |
| --- | --- |
| `/` and `/home` | Home |
| `/about` | About |
| `/contact` | Contact form. Built, but not linked from the header or footer. |

Unknown paths redirect to `/`.

## Deploy

The public site is hosted on Netlify. `netlify.toml` rewrites client-side routes to `index.html`, so a refresh of `/about` loads the app instead of a 404. That rewrite applies on the next Netlify deploy.

`npm run deploy` publishes `dist/` to GitHub Pages. That host does not use the Netlify rewrite.
