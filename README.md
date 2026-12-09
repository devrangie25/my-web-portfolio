# My Web Portfolio

A modern personal developer portfolio built with **[Nuxt 4](https://nuxt.com/)**, **Vue 3**, **TypeScript**, **Tailwind CSS**, **shadcn-vue**, **Lucide**, and **Anime.js**.

Application source lives under the Nuxt 4 [`app/` directory](https://nuxt.com/docs/4.x/guide/directory-structure/app): routes, components, composables, and content. The `~` alias resolves to `app/`.

All copy and portfolio entries are centralized in `app/data/` so you can replace dummy content without touching layout code.

## Requirements

- **Node.js** 20.x or newer (recommended for Nuxt 4)
- **npm** 10+

## Stack

| Tool | Version (see `package.json`) |
| --- | --- |
| Nuxt | 4.x (`nuxt`) |
| Vue | 3.x |
| Tailwind CSS | 4.x via `@tailwindcss/vite` |
| shadcn-vue | `shadcn-nuxt` module |
| Icons | `@nuxt/icon` (Simple Icons + Lucide) |
| Motion | Anime.js 5 |
| Deploy | Nitro `vercel` preset |

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

If a dev server is already running on port 3000, stop it or run `npx nuxt dev --takeover`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build locally |
| `npm run typecheck` | Vue + TypeScript check (`vue-tsc` via Nuxt) |
| `npm run generate` | Static site generation (when applicable) |
| `npm run generate:cv` | Regenerate `public/files/sample-cv.pdf` from `app/data/` (run after you change profile, experience, skills, or projects) |
| `npm run postinstall` | Generate Nuxt types (`nuxt prepare`) |

## Customize content

Edit files under `app/data/`:

| File | Purpose |
| --- | --- |
| `app/data/profile.ts` | Name, bio, location, email, CV path, image |
| `app/data/navigation.ts` | Header/footer links |
| `app/data/skills.ts` | Skill categories and icons |
| `app/data/projects.ts` | Portfolio items |
| `app/data/experiences.ts` | Work history |
| `app/data/clients.ts` | Sample client strip |
| `app/data/testimonials.ts` | Testimonials; set `showTestimonials` to `false` to hide |
| `app/data/social.ts` | Social URLs |

Replace assets in `public/images/`. Regenerate the sample CV after editing portfolio data:

```bash
npm run generate:cv
```

This writes `public/files/sample-cv.pdf` from the same content in `app/data/`.

## Contact form

`app/composables/useContactForm.ts` validates on the client only. Connect your API when ready:

```ts
await $fetch('/api/contact', { method: 'POST', body: form })
```

## Deploy to Vercel

1. Push to GitHub: `devrangie25/my-web-portfolio`.
2. [Import the repository](https://vercel.com/new) on Vercel.
3. Framework preset: **Nuxt** (build command `npm run build`; output is handled by Nitro).
4. Deploy.

No environment variables are required for this frontend demo.

## Project structure (Nuxt 4)

```text
my-web-portfolio/
├── app/
│   ├── app.vue              # Root shell
│   ├── assets/css/          # Global styles (Tailwind)
│   ├── components/          # layout, sections, shared, ui
│   ├── composables/
│   ├── data/
│   ├── layouts/
│   ├── lib/                 # cn(), button variants
│   ├── pages/               # File-based routes
│   └── types/
├── public/                  # Static files
├── nuxt.config.ts
└── package.json
```

## License

Private portfolio project — customize and use as you like.