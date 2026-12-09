# My Web Portfolio

A modern personal developer portfolio built with **Nuxt 3+**, **Vue 3**, **TypeScript**, **Tailwind CSS**, **shadcn-vue**, **Lucide**, and **Anime.js**.

All content is driven by centralized files in `data/` so you can swap dummy copy, projects, and links without touching layout code.

## Stack

- [Nuxt](https://nuxt.com/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn-vue](https://www.shadcn-vue.com/) via `shadcn-nuxt`
- [@nuxt/icon](https://nuxt.com/modules/icon) (Simple Icons + Lucide)
- [Anime.js](https://animejs.com/) for motion (respects `prefers-reduced-motion`)
- [Vercel](https://vercel.com/) deployment preset (`nitro.preset: 'vercel'`)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build locally |
| `npm run generate` | Static generate (if needed) |
| `npm run postinstall` | Prepare Nuxt types (`nuxt prepare`) |

Run type checking:

```bash
npx nuxt typecheck
```

## Customize content

Edit these files:

- `data/profile.ts` — name, bio, location, email, CV path, image
- `data/navigation.ts` — header/footer links
- `data/skills.ts` — skill categories and icons
- `data/projects.ts` — portfolio items
- `data/experiences.ts` — work history
- `data/clients.ts` — sample client strip
- `data/testimonials.ts` — set `showTestimonials` to `false` to hide
- `data/social.ts` — social URLs

Replace images under `public/images/` and `public/files/sample-cv.pdf`.

## Contact form

`composables/useContactForm.ts` validates on the client only. Connect your API when ready:

```ts
await $fetch('/api/contact', { method: 'POST', body: form })
```

## Deploy to Vercel

1. Push this repository to GitHub (`devrangie25/my-web-portfolio`).
2. Import the repo in [Vercel](https://vercel.com/new).
3. Framework preset: **Nuxt** (defaults are usually correct).
4. Build command: `npm run build` — Output: Nuxt/Vercel integration handles Nitro output.
5. Deploy.

No environment variables are required for the static demo frontend.

## Project structure

```
components/
  layout/     # Header, footer
  sections/   # Page sections
  shared/     # Reusable blocks
  ui/         # shadcn-style primitives
composables/  # Scroll spy, animations, form
data/         # Portfolio content
types/        # Shared TypeScript types
```

## License

Private portfolio project — customize and use as you like.