accent border, soft shadow and lift on hover |# DESIGN-GUIDE.md
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |## Design Philosophy
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |Follows this core aesthetic principles: **clean, minimal, content-first**. The design should never compete with the content-everything exists to serve readability.
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |Inspired by [AstroPaper](https://github.com/satnaing/astro-paper).
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |---
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |## Unified CSS Class System
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |All styles are defined in `@src/styles/global.css`. No inline `<style>` allowed in components.
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |### Typography Classes
accent border, soft shadow and lift on hover || Class | Description |
accent border, soft shadow and lift on hover ||-------|-------------|
accent border, soft shadow and lift on hover || `title-xl` | Page title (1.5rem, 800) |
accent border, soft shadow and lift on hover || `title-lg` | Section title (1.25rem, 700) |
accent border, soft shadow and lift on hover || `title-md` | Subsection (1.1rem, 700) |
accent border, soft shadow and lift on hover || `body` | Body text (0.95rem, 1.65 line-height) |
accent border, soft shadow and lift on hover || `body-sm` | Small text (0.85rem) |
accent border, soft shadow and lift on hover || `body-xs` | Tiny text (0.75rem) |
accent border, soft shadow and lift on hover || `mono` | Code/text (JetBrains Mono) |
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |### Layout Classes
accent border, soft shadow and lift on hover || Class | Description |
accent border, soft shadow and lift on hover ||-------|-------------|
accent border, soft shadow and lift on hover || `container-narrow` | Max-width 800px |
accent border, soft shadow and lift on hover || `space-y-1` to `space-y-4` | Margin bottom scale (0.5-2rem) |
accent border, soft shadow and lift on hover || `gap-1` to `gap-4` | Gap scale |
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |### Component Classes
accent border, soft shadow and lift on hover || Class | Description |
accent border, soft shadow and lift on hover ||-------|-------------|
accent border, soft shadow and lift on hover || `card` | List item container with border-bottom |
accent border, soft shadow and lift on hover || `card-grid` | Grid that holds boxed cards |
accent border, soft shadow and lift on hover || `card-box` | Boxed card with border, accent border on hover |
accent border, soft shadow and lift on hover || `card-box-row` | Add to `card-box` to put a photo beside the text |
accent border, soft shadow and lift on hover || `media-item` | List item with room for a photo beside the text (add `has-image` when there is one) |
accent border, soft shadow and lift on hover || `media-image` | Cropped photo inside a `media-item` |
| `carousel`, `carousel-*` | Photo carousel on the home page |
accent border, soft shadow and lift on hover || `card-title` | Title link with hover effect |
accent border, soft shadow and lift on hover || `card-meta` | Metadata row with opacity |
accent border, soft shadow and lift on hover || `card-desc` | Description with 2-line clamp |
accent border, soft shadow and lift on hover || `card-link` | External link button |
accent border, soft shadow and lift on hover || `tag` | Minimal accent-colored badge |
accent border, soft shadow and lift on hover || `btn` | Standard button |
accent border, soft shadow and lift on hover || `btn-sm` | Small button |
accent border, soft shadow and lift on hover || `btn-icon` | Icon-only circular button |
accent border, soft shadow and lift on hover || `icon-btn` | Social/share buttons |
accent border, soft shadow and lift on hover || `social-link` | Social icon links |
accent border, soft shadow and lift on hover || `link` | Text link with underline |
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |### Layout Section Classes
accent border, soft shadow and lift on hover || Class | Description |
accent border, soft shadow and lift on hover ||-------|-------------|
accent border, soft shadow and lift on hover || `sidebar` | 280px sticky profile sidebar |
accent border, soft shadow and lift on hover || `sidebar-avatar` | 112px circular avatar |
accent border, soft shadow and lift on hover || `sidebar-name` | Name heading |
accent border, soft shadow and lift on hover || `sidebar-info` | Institution/info text |
accent border, soft shadow and lift on hover || `sidebar-bio` | Short bio text |
accent border, soft shadow and lift on hover || `navbar` | Top navigation bar |
accent border, soft shadow and lift on hover || `nav-links` | Nav link list |
accent border, soft shadow and lift on hover || `nav-link` | Nav link with active indicator |
accent border, soft shadow and lift on hover || `main-content` | Right content area wrapper |
accent border, soft shadow and lift on hover || `main-body` | Content padding container |
accent border, soft shadow and lift on hover || `footer` | Site footer |
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |### Prose Classes
accent border, soft shadow and lift on hover || Class | Description |
accent border, soft shadow and lift on hover ||-------|-------------|
accent border, soft shadow and lift on hover || `prose` | Main content wrapper |
accent border, soft shadow and lift on hover || `prose h1/h2/h3` | Heading styles |
accent border, soft shadow and lift on hover || `prose p` | Paragraph styling |
accent border, soft shadow and lift on hover || `prose ul/ol` | List styling with accent markers |
accent border, soft shadow and lift on hover || `prose code` | Inline code styling |
accent border, soft shadow and lift on hover || `prose pre` | Code block with border |
accent border, soft shadow and lift on hover || `prose img` | Image styling |
accent border, soft shadow and lift on hover || `prose blockquote` | Quote styling |
accent border, soft shadow and lift on hover || `prose hr` | Horizontal divider |
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |---
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |## Layout
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |### 2-Column Structure (Primary)
accent border, soft shadow and lift on hover |- **Left Sidebar:** Sticky profile with name, institution, social links, short bio. Width 280px desktop.
accent border, soft shadow and lift on hover |- **Right Main:** Scrollable content area. Max-width 800px for optimal reading line length.
accent border, soft shadow and lift on hover |- **Responsive:** Sidebar collapses to top header + border on mobile.
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |### Spacing (Compact)
accent border, soft shadow and lift on hover |- Vertical whitespace between sections: 2rem
accent border, soft shadow and lift on hover |- Items in lists separated by 2rem gaps
accent border, soft shadow and lift on hover |- Paragraphs use tighter line-height (1.65-1.7)
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |---
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |## Color
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |### Principles (AstroPaper-inspired)
accent border, soft shadow and lift on hover |- **Monochromatic base:** Let content breathe. No competing colors.
accent border, soft shadow and lift on hover |- **Accent = function:** Use accent only for hover states, active links, and subtle highlights.
accent border, soft shadow and lift on hover |- **One accent color per theme:** Never use multiple accent colors together.
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |### Theme System
accent border, soft shadow and lift on hover |- Themes configured in `src/config/themes.ts` - unified THEMES object with `isDark` flag
accent border, soft shadow and lift on hover |- Each theme defines 6 tokens: `background`, `foreground`, `accent`, `muted`, `border`, `surface`
accent border, soft shadow and lift on hover |- All CSS variables injected into `src/styles/global.css`
accent border, soft shadow and lift on hover |- Users select active light/dark themes via `src/config/site.ts` (`THEME_CONFIG.themeLight`, `THEME_CONFIG.themeDark`)
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |### Contrast (non-negotiable)
accent border, soft shadow and lift on hover |- Text must pass WCAG AAA contrast in both light and dark modes.
accent border, soft shadow and lift on hover |- Minimum 7:1 contrast ratio for body text.
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |---
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |## Typography
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |### Font Stack
accent border, soft shadow and lift on hover |- **Body/Headings:** Inter (via @fontsource/inter)
accent border, soft shadow and lift on hover |- **Code/Tags/Metadata:** JetBrains Mono (via @fontsource/jetbrains-mono)
accent border, soft shadow and lift on hover |- No external web fonts—self-host via fontsource packages
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |### Hierarchy
accent border, soft shadow and lift on hover |- **Page title:** 1.5rem, font-weight 800, letter-spacing -0.02em, line-height 1.2
accent border, soft shadow and lift on hover |- **Section heading (h2):** 1.25rem, font-weight 700, border-bottom 1px solid border
accent border, soft shadow and lift on hover |- **Body text:** 0.95rem, line-height 1.65, opacity 0.92
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |---
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |## UI Components
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |### Flat Design
accent border, soft shadow and lift on hover |- **No drop shadows**, except the soft shadow and lift when pointing at a `card-box`.
accent border, soft shadow and lift on hover |- **NO glassmorphism.**
accent border, soft shadow and lift on hover |- NO heavy gradients.
accent border, soft shadow and lift on hover |- Separation = 1px solid border OR subtle background variation.
accent border, soft shadow and lift on hover |- **Rounded corners:** 0.75rem on all cards, photos and code blocks. Set once as `--radius-box` in `global.css`; use `var(--radius-box)` in CSS or `rounded-box` as a class.
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |### Links
accent border, soft shadow and lift on hover |- Underline with 4px offset.
accent border, soft shadow and lift on hover |- Hover: color shifts to accent, full opacity.
accent border, soft shadow and lift on hover |- Transition: 0.2s ease.
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |### Buttons
accent border, soft shadow and lift on hover |- Flat, no shadows.
accent border, soft shadow and lift on hover |- Hover: subtle border/color change.
accent border, soft shadow and lift on hover |- Icon buttons use 50% border-radius.
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |### Icons
accent border, soft shadow and lift on hover |- Outline style (Lucide/Tabler style).
accent border, soft shadow and lift on hover |- stroke-width: 1.5px.
accent border, soft shadow and lift on hover |- Sizes: 24px (standard).
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |---
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |## Accessibility
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |- **Focus rings:** Visible dashed outline for keyboard navigation.
accent border, soft shadow and lift on hover |- **Reduced motion:** Respect `prefers-reduced-motion` media query.
accent border, soft shadow and lift on hover |- **Alt text:** Required for all images.
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |---
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |## Implementation Notes
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |- **No `<style>` in `.astro` files.** All styles in global.css or via Tailwind classes.
accent border, soft shadow and lift on hover |- **Tailwind v4:** Uses `@tailwindcss/vite` plugin (no `tailwind.config.js`).
accent border, soft shadow and lift on hover |- Tailwind utilities allowed for layout, but prefer unified CSS classes.
accent border, soft shadow and lift on hover |- Use CSS variables (e.g., `var(--foreground)`, `var(--accent)`) for theming.
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |---
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |## File Structure
accent border, soft shadow and lift on hover |
accent border, soft shadow and lift on hover |```
accent border, soft shadow and lift on hover |src/
accent border, soft shadow and lift on hover |├── components/
accent border, soft shadow and lift on hover |│   ├── layout/
accent border, soft shadow and lift on hover |│   │   ├── LeftSidebar.astro   (uses .sidebar, .sidebar-avatar, .sidebar-name, .social-link)
accent border, soft shadow and lift on hover |│   │   ├── Navbar.astro        (uses .navbar, .nav-links, .nav-link, .btn-icon)
accent border, soft shadow and lift on hover |│   │   ├── RightMain.astro     (uses .main-content, .main-body)
accent border, soft shadow and lift on hover |│   │   └── Footer.astro        (uses .footer)
accent border, soft shadow and lift on hover |│   ├── content/
accent border, soft shadow and lift on hover |│   │   └── ContentLinks.astro
accent border, soft shadow and lift on hover |│   └── ui/
accent border, soft shadow and lift on hover |│       ├── BaseItemCard.astro  (uses .card, .card-title, .card-meta, .card-desc)
accent border, soft shadow and lift on hover |│       ├── Tag.astro          (uses .tag)
accent border, soft shadow and lift on hover |│       ├── BackLink.astro    (uses .back-link)
accent border, soft shadow and lift on hover |│       ├── ShareButtons.astro (uses .icon-btn)
accent border, soft shadow and lift on hover |│       └── Icon.astro
accent border, soft shadow and lift on hover |├── layouts/
accent border, soft shadow and lift on hover |│   ├── BaseLayout.astro
accent border, soft shadow and lift on hover |│   ├── BaseDetail.astro       (uses .prose, .page-title, .card-meta)
accent border, soft shadow and lift on hover |│   ├── BaseListing.astro      (uses .item-list, .page-header)
accent border, soft shadow and lift on hover |│   └── DevToolsLayout.astro
accent border, soft shadow and lift on hover |└── styles/
accent border, soft shadow and lift on hover |    └── global.css             (all unified classes)
accent border, soft shadow and lift on hover |```