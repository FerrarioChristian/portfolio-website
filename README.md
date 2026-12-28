# Christian Ferrario — Portfolio Website

Personal software engineering portfolio showcasing projects, architectural case studies, academic background, work experience, and personal developer workflow.

**Live:** [www.ferraa.it](https://www.ferraa.it)

## Highlights

- **Static Site Generation (SSG):** Built with SvelteKit 2, Svelte 5 Runes, and `@sveltejs/adapter-static` with full prerendering.
- **Projects & Interactive Case Studies (`/projects`):** Tiered showcase featuring full-screen featured projects, secondary case studies, an archive of smaller CS explorations, and lazy-loaded bilingual case study modals with light/dark previews.
- **Unified Journey (`/experience`):** Alternating chronological timeline combining academic degrees (with interactive exam transcripts and thesis PDFs) and industry experience.
- **Beyond Code (`/about`):** Terminal-first development workflow (Ghostty, tmux, Neovim), always-on Linux home lab setup, competitive Counter-Strike, and DIY sim racing hardware.
- **Bilingual (IT / EN):** Client-side reactive localization without duplicate routes, persisted in `localStorage` with browser locale detection.
- **Design System:** Tailwind CSS v4 (CSS-first), `zinc` monochrome palette, native light/dark theme toggle, squircle corner tokens (`@toolwind/corner-shape`), desktop scroll-snap on the home page, and a pointer-gated custom cursor trailer.

## Tech Stack

- **Framework:** [SvelteKit 2](https://svelte.dev/docs/kit) & [Svelte 5](https://svelte.dev) (Runes)
- **Language:** TypeScript
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com) + [`@toolwind/corner-shape`](https://github.com/toolwind/corner-shape)
- **Bundler:** Vite 8
- **Deployment:** Static output via `@sveltejs/adapter-static`

## Project Structure

```text
src/
├── routes/                  # Pages (/, /projects, /experience, /about) & layout.css
└── lib/
    ├── components/          # UI primitives, modals, header/footer, page sections
    ├── content/projects/    # Bilingual (it/ & en/) case study components
    ├── data/                # Structured datasets (projects.ts, academic.ts, about.ts)
    └── i18n/                # Reactive locale store & t() helper
static/
├── assets/                  # Project covers, case study media, CV
├── fonts/                   # Local subsetted Material Symbols Rounded font
├── reports/                 # Project PDF reports
└── theses/                  # B.Sc. and M.Sc. thesis PDFs
```

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check with svelte-check
npm run check

# Build static production bundle
npm run build

# Preview production build locally
npm run preview
```

## Documentation

- [Internationalization (i18n) Guide](docs/i18n.md) — Architecture, translation rules, and checklist for adding bilingual content.
