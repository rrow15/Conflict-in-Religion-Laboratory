# AGENTS.md

## Commands
- `npm run dev` - Start dev server
- `npm run build` - Production build
- `npm run preview` - Preview build

## Requirements
- Node.js >= 22.12.0

## Architecture
- **Barrel files:** `src/config/index.ts`, `src/types/index.ts`
- **Content:** `src/content/` - Add `.md` files to subdirectories (team/, research/, publications/, news/, posts/). `home/` holds the home page sections. `bio/` holds the lab description in the side panel and footer (`about.md` frontmatter) and contact text. Blog posts live in `posts/` but are shown at `/blog`.
- **Schemas:** `src/content.config.ts` - Allowed frontmatter fields for each content type
- **Config:** `src/config/` - site.ts (SITE, THEME_CONFIG, SETTINGS, ANALYTICS), pages.ts (PAGES), navigation.ts (NAV_LINKS), social.ts (SOCIALS), themes.ts
- **Types:** `src/types/` - content.ts (Bio, Publication, etc.), display.ts (ListingItem, DetailItem), config.ts, themes.ts
- **Styles:** `src/styles/global.css` - Theme colors, base styles
- **Assets:** `src/assets/icons.ts` - Icon definitions

## Key Constraints
- **No `<style>` in `.astro` files** - Use global.css and Tailwind classes in components
- **Layout:** Navbar across the top, then the page, then the footer. `SidePanel.astro` ("Get involved") slides over the page from a tab on the left edge. It shows the lab description, then research projects with `study.open: true` and the newest news and posts. The home page starts with a full-width welcome section below the navbar (`WelcomeSection.astro`). Home sections use `layout`: `topic` (picture beside text), `center`, `quote` or `slider` (`ExperienceSlider.astro`: a question answered by tapping one of five dots, then facts; nothing is stored)
- **Site prefix:** The site is served under `/Conflict-in-Religion-Laboratory`. Start internal links and image paths with `${import.meta.env.BASE_URL}`
- **Page titles and switches:** Read `title`, `subtitle` and `isActive` from `PAGES`; do not type titles into pages
- **Reuse shared styles:** Use the classes in DESIGN-GUIDE.md (`card-box`, `media-item`, `page-title`, etc.) and theme variables; no fixed colours
- **Corners:** Use `rounded-box` or `var(--radius-box)`
- **Markdown-driven:** All content in `.md` files with YAML frontmatter
- **Photos:** `image` fields hold a path under `public/`, such as `/images/news/x.jpg`. Files there are served as they are, so resize to about 800px wide first
- **Team cards:** `MemberCard.astro` uses `short_bio` and `interests`, falling back to `summary` and the first two `research` items. A lone director gets a wide card with the Markdown bio note (`short_bio` on phones). Each section sorts by `order`, then first name. Profile pages use `research` and the Markdown body
- **Home page:** One file per section in `src/content/home/`, sorted by `order`. The lowest is the welcome section
- **Links between pages:** Check `PAGES.<page>.isActive` before linking to a page from shared components
- **Theme config:** Use `THEME_CONFIG` for theme settings (lightAndDark, themeLight, themeDark)

## Notes
- Pushing to `main` publishes to GitHub Pages (`.github/workflows/deploy.yml`). Pushes that only change README.md, AGENTS.md, DESIGN-GUIDE.md or example_contents/ do not redeploy
- Tailwind CSS v4 uses `@tailwindcss/vite` plugin (no tailwind.config.js)
- LaTeX math rendering via remark-math/rehype-katex
- Analytics supported via GA4 (`ga4Id`) and Umami (`umami.websiteId`) — configure in `src/config/site.ts`
- No lint/typecheck scripts configured
- Commits use the GitHub profile set in this repo's git settings (user.name and user.email). Do not add Co-Authored-By lines