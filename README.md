# Ajit Gupta, Portfolio

Personal portfolio for a backend and data engineer. Live at [ajitgupta.online](https://www.ajitgupta.online).

The design is called **Topographic Blueprint**: warm paper, serif headings, monospace labels, one terracotta accent, and faint contour lines behind every page.

## Pages

| Route | What is on it |
| --- | --- |
| `/` | Hero with a sketch plate (hover for a photo lens, double-click for the framed photo), stats, and cards to the other pages |
| `/experience` | Work timeline, technical skills, and education in one page. `/skills` redirects here |
| `/building` | Solo products and open source, with a details panel under each row |
| `/freelance` | Client systems, each with a short flow of how it works. Ordered from most to least complex |
| `/hackathons` | Podium finishes, other highlights, and a plain list of the rest |
| `/creator` | Brands I have worked with: live collab card fetched from X Creator (`xcreators.pages.dev/unfiltered_ajit/collabs`) |
| `/hobbies` | Sketch carousel and gallery, plus the other hobbies |
| `/contact` | Contact form (EmailJS) and social links |

## Stack

- React 19 and TypeScript
- Vite 7, with a prerender step so every route ships as static HTML
- Plain CSS with shared tokens in `src/index.css` (no CSS framework)
- `lucide-react` icons, `@emailjs/browser` for the form, Vercel Web Analytics
- Fonts from Google Fonts: Playfair Display, Inter, JetBrains Mono

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, build, and prerender all routes
npm run preview    # serve the production build
npm run lint
```

### Environment variables

The contact form sends through EmailJS. Create `.env.local` with:

```
VITE_SERVICE_ID=
VITE_TEMPLATE_ID=
VITE_PUBLIC_KEY=
```

Without these the form shows its error message. Everything else works.

## Project structure

```
src/
  App.tsx              Router-less page switch, route meta, shared shell
  routes.ts            Route list: titles, descriptions, aliases, sitemap data
  index.css            Design tokens, typography, buttons, page header
  components/          One component and one CSS file per page or section
  data/
    sketches.ts        File names of the sketches shown on /hobbies
    creatorBrands.ts   Fallback brands and post links for /creator and /collab
scripts/prerender.mjs  Builds static HTML per route and the sitemap
public/
  logos/               Project logos used on /building
  hero-mountains.jpg   Sketch on the home page
  hero-trek.jpg        Photo revealed by the sketch lens
  assets/sketch/       Hobby sketches
vercel.json            Clean URLs, redirects (apex to www, /skills, /education), caching
```

## SEO and AI discovery

- `scripts/prerender.mjs` writes per-route title, description, canonical and Open Graph tags, a `BreadcrumbList` for sub-routes, `sitemap.xml`, and a `404.html` (`noindex`) that Vercel serves with a real 404
- `public/llms.txt` (page index), `public/llms-full.txt` (all content in one file) and `public/ai.txt` are static, so update them by hand when page content changes
- New pages go in `src/routes.ts`; the sitemap picks them up on the next build

## Design system

- **Colors:** paper `#faf9f6`, ink `#1c2621`, terracotta accent `#d95d39`, sage `#4a6b5d`. Small text uses darker variants so it passes contrast on paper.
- **Type:** Playfair Display for headings, Inter for body, JetBrains Mono for labels, dates and tags.
- **Spacing:** a 4px-based scale (`--space-1` to `--space-9`). Use these steps instead of one-off values.
- **Cards:** 1px hairline border, 10px radius, no heavy shadows.
- **Background:** one fixed contour layer in `TopoBackground`, rendered once in `App.tsx`.
- **Phones:** every page is checked at about 300px wide. Detail panels use CSS `order` to open directly under the card that was tapped.

## Common edits

- **Add a project to /building:** add an entry in `src/components/Building.tsx`. Put its logo in `public/logos/` (optional) and set `logo`.
- **Add a freelance project:** add an entry with a `tagline` and a short `flow` (3 to 5 steps) in `src/components/Freelance.tsx`.
- **Add a hackathon:** add an entry in `src/components/Hackathons.tsx` with a `tier` of `podium` or `notable`. Smaller entries go in the `OTHERS` list.
- **Change page titles or descriptions:** edit `src/routes.ts`. The prerender script and sitemap read from it.
- **Add a route:** add it to `CANONICAL_ROUTES`, handle its section in `App.tsx`, and add a link in `Navbar.tsx`.

## Photos

Strip metadata and resize any phone photo before adding it to `public/`. Phone photos carry GPS coordinates.

## License

Open source and free for personal use.

## Links

- GitHub: [github.com/ajitg25](https://github.com/ajitg25)
- LinkedIn: [linkedin.com/in/ajit-gupta25](https://www.linkedin.com/in/ajit-gupta25)
- X: [@unfiltered_ajit](https://x.com/unfiltered_ajit)
