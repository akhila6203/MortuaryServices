#  MortuaryServices- React + Tailwind CSS

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production files in /dist
```
Hosting: `public/_redirects` (Netlify) and `vercel.json` (Vercel) are included so that links like
`/services/mortuary-room` also work when the page is refreshed. On other hosts, point all
unknown URLs to `index.html`.

## Where to change things
| What | File |
|------|------|
| Phone number (ONE number for the whole site), email, address, social links | `src/data/site.js` |
| Services (names, text, steps, FAQ, images) - also builds the header dropdown, home cards, footer | `src/data/services.js` |
| Home slider | `src/data/slides.js` |
| Gallery photos and categories | `src/data/gallery.js` |
| Blog posts (add / edit) | `src/data/blogs.js` |
| FAQ on home | `src/data/faqs.js` |
| Colours (logo navy + orange) | `tailwind.config.js` |
| Font sizes (nothing below 16px) | `tailwind.config.js` (fontSize) |
| Footer font sizes (18 / 19 / 20px) | `src/index.css` (.footer-text, .footer-title) |

## Pages
`/` Home, `/about`, `/services`, `/services/:id` (one page per service), `/gallery`,
`/blogs`, `/blogs/:slug` (article + "More to read" on the right), `/contact`.
