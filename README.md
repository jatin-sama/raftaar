# RAFTAAR — Official Home (concept)

A React + Vite conversion of the Raftaar concept website. It is a **design concept for visualization only** and is not affiliated with or approved by Raftaar, Kalamkaar or their teams.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs /dist (static files, any host)
npm run preview
```

Node 18+ is required.

## Structure

```
public/assets/        videos, photos, album covers, product images (real files)
src/
  main.jsx            entry
  App.jsx             shell: intro gate, nav, sound, page switch, footer
  pages/              Home.jsx, Story.jsx (two pages, one URL space)
  sections/           one component per chapter (Hero, Music, Live, Gallery, Store, Work,
                      StoryBand, Label, Book, Pit, Origin, Timeline, Press, Legacy)
  components/         shared UI: Nav, IntroGate, SoundToggle, Viewfinder, Lightbox,
                      GenerativeArt, VinylCanvas, Decor (ticker, wave, film strip, barcode), Ui (forms, headings)
  hooks/              useHashRoute, useReveal, useScrollEffects, useActiveSection, useMedia
  lib/                beat.js (Web Audio lo-fi beat), vinyl.js (canvas drawing)
  data/               content.js (all copy and lists), assets.js (media paths)
  styles/main.css     global design system (tokens, layout, effects)
```

## Routing

`useHashRoute` maps hashes to pages. `#story`, `#origin`, `#evolution`, `#impact` and `#legacy` show the Story page; every other hash shows Home and scrolls to that section. It uses plain hashes so it works on any static host without server rules. To use React Router or Next.js, turn `pages/` into routes and keep the sections as they are.

## Replace before going live

- `src/data/content.js` → `CONTACT` placeholder inboxes, `LINKS.spotify` (currently a Spotify search, add the real artist URL), demo tour dates (`SHOWS`), concept products (`PRODUCTS`).
- `MailForm` in `components/Ui.jsx` opens the visitor's email app. Swap its `onSubmit` for a request to a form or email service (Formspree, Mailchimp, your API).
- Store buttons ("Notify me") should point to a real shop (for example Shopify).
- Media in `public/assets` was supplied by the site creator. Credits and permissions must be confirmed. Album covers belong to the artist and labels.
- Remove `IntroGate` from `App.jsx` once the site is approved and official.

## Notes

- Plain CSS in `styles/main.css` keeps the original design 1:1. Splitting it into CSS Modules or Tailwind is a natural next step.
- `useReveal` adds an `in` class to elements marked `.rv` using IntersectionObserver.
- Respects `prefers-reduced-motion` (videos show controls instead of autoplay, vinyl and parallax stop).
- Facts come from public sources listed in the footer (`SOURCES`). Do not add claims without a source.
