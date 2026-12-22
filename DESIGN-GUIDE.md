# DESIGN-GUIDE.md

## Design Philosophy

Follows this core aesthetic principles: **clean, minimal, content-first**. The design should never compete with the content-everything exists to serve readability.

Inspired by [AstroPaper](https://github.com/satnaing/astro-paper).

---

## Unified CSS Class System

All styles are defined in `@src/styles/global.css`. No inline `<style>` allowed in components.

### Typography Classes
| Class | Description |
|-------|-------------|
| `page-title` | Page title (2rem to 3rem, 800) |
| `page-subtitle` | Text under the page title (1.15rem) |
| `title-xl` | Large heading (1.5rem, 800) |
| `title-lg` | Section title (1.25rem, 700) |
| `title-md` | Subsection (1.1rem, 700) |
| `body` | Body text (0.95rem, 1.65 line-height) |
| `body-sm` | Small text (0.85rem) |
| `body-xs` | Tiny text (0.75rem) |
| `mono` | Code/text (JetBrains Mono) |

### Layout Classes
| Class | Description |
|-------|-------------|
| `container-narrow` | Centred column, max-width 800px. Put the page header inside it too |
| `space-y-1` to `space-y-4` | Margin bottom scale (0.5-2rem) |
| `gap-1` to `gap-4` | Gap scale |

### Component Classes
| Class | Description |
|-------|-------------|
| `card` | List item container with border-bottom |
| `card-grid` | Grid that holds boxed cards |
| `card-box` | Boxed card with border, accent border, soft shadow and lift on hover |
| `card-box-row` | Add to `card-box` to put a photo beside the text |
| `team-header` | Add to `page-header` on the Team page: less space under the title, so the director's card fits on screen |
| `team-grid` | Team page grid: three cards in a row on a laptop, two on a tablet, one on a phone |
| `member-card`, `member-head`, `member-photo`, `member-role` | Team cards: a small 4:5 photo beside the name and role, then the whole short bio below |
| `member-card-wide`, `member-bio`, `member-bio-short` | The lone director's card: as wide as the page, with the photo beside the full bio note. On phones and small windows it shows `short_bio` instead |
| `media-item` | List item with room for a photo beside the text (add `has-image` when there is one) |
| `media-image` | Photo inside a `media-item`, in its own shape. Size limit: `src/utils/photoSize.ts` |
| `carousel`, `carousel-*` | Photo carousel on the home page |
| `card-title` | Title link with hover effect |
| `card-meta` | Metadata row with opacity |
| `card-desc` | Description with 2-line clamp |
| `card-link` | External link button |
| `tag` | Minimal accent-colored badge |
| `btn` | Standard button |
| `btn-sm` | Small button |
| `btn-icon` | Icon-only circular button |
| `icon-btn` | Social/share buttons |
| `link` | Text link with underline |

### Layout Section Classes
| Class | Description |
|-------|-------------|
| `side-panel`, `side-panel-*` | "Get involved" panel and its tab on the left edge |
| `welcome`, `welcome-*` | Full-width welcome section below the menu. Colours: `--welcome-bg`, `--welcome-fg` |
| `bounce-in`, `fade-in`, `pop`, `pop-2`, `pop-3` | Entrance animations on the home page. Parts marked `pop` move in when their section scrolls into view (`is-visible` is set by the script in `src/pages/index.astro`): `bounce-in` rises and bounces, `fade-in` gently fades in. `pop-2` and `pop-3` start a little later |
| `topic`, `topic-flip`, `topic-title` | Picture beside text on the home page |
| `topic-card` | Adds a box around the section with the photo gallery |
| `quote-band` | Quote across the full width of the home page, text on the right |
| `experience`, `experience-*` | Question on the home page, answered by tapping one of five dots, with fact cards that appear one at a time |
| `topic-center` | Key home section with no picture: larger centred text on a beige band (`--band-bg`) across the window. Uses `fade-in` |
| `home-image` | Home page photo, or its dashed placeholder |
| `navbar` | Top navigation bar |
| `nav-logos`, `nav-logo` | CORE and DLSU logos in the menu bar |
| `nav-links` | Nav link list |
| `nav-link` | Nav link with active indicator |
| `main-content` | Wraps the page content and footer |
| `main-body` | Content padding container |
| `footer` | Site footer |

### Prose Classes
| Class | Description |
|-------|-------------|
| `prose` | Main content wrapper |
| `prose h1/h2/h3` | Heading styles |
| `prose p` | Paragraph styling |
| `prose ul/ol` | List styling with accent markers |
| `prose code` | Inline code styling |
| `prose pre` | Code block with border |
| `prose img` | Image styling |
| `prose blockquote` | Quote styling |
| `prose hr` | Horizontal divider |

---

## Layout

### One-Column Structure
- **Navbar:** Full width across the top, with the DLSU and CORE logos on the left. On phones the links sit below the logos.
- **Welcome (home only):** As wide as the window, below the navbar.
- **"Get involved" panel:** Fixed to the left edge. Only the tab shows until it is hovered, tapped or focused.
- **Page content:** Centred, up to 1152px wide. Long text uses `container-narrow` (800px) for readable lines.
- **Footer:** Lab name, description, social links and the theme switch.
- **Responsive:** Home page pictures stack above their text on small screens.

### Spacing (Compact)
- Vertical whitespace between sections: 2rem
- Items in lists separated by 2rem gaps
- Paragraphs use tighter line-height (1.65-1.7)

---

## Color

### Principles (AstroPaper-inspired)
- **Monochromatic base:** Let content breathe. No competing colors.
- **Accent = function:** Use accent only for hover states, active links, and subtle highlights.
- **One accent color per theme:** Never use multiple accent colors together.

### Theme System
- Themes configured in `src/config/themes.ts` - unified THEMES object with `isDark` flag
- Each theme defines 6 tokens: `background`, `foreground`, `accent`, `muted`, `border`, `surface`
- All CSS variables injected into `src/styles/global.css`
- Users select active light/dark themes via `src/config/site.ts` (`THEME_CONFIG.themeLight`, `THEME_CONFIG.themeDark`)

### Contrast (non-negotiable)
- Text must pass WCAG AAA contrast in both light and dark modes.
- Minimum 7:1 contrast ratio for body text.

---

## Typography

### Font Stack
- **Body/Headings:** Inter (via @fontsource/inter)
- **Code/Tags/Metadata:** JetBrains Mono (via @fontsource/jetbrains-mono)
- No external web fonts—self-host via fontsource packages

### Hierarchy
- **Page title:** 2rem to 3rem depending on screen width, font-weight 800, letter-spacing -0.02em, line-height 1
- **Section heading (h2):** 1.25rem, font-weight 700
- **Body text:** 0.95rem, line-height 1.65, opacity 0.92

---

## UI Components

### Flat Design
- **No drop shadows**, except on `card-box` when pointed at, on `topic-card`, and on the open side panel.
- **NO glassmorphism.**
- NO heavy gradients.
- Separation = 1px solid border OR subtle background variation.
- **Rounded corners:** 0.75rem on all cards, photos and code blocks. Set once as `--radius-box` in `global.css`; use `var(--radius-box)` in CSS or `rounded-box` as a class.

### Links
- Underline with 4px offset.
- Hover: color shifts to accent, full opacity.
- Transition: 0.2s ease.

### Buttons
- Flat, no shadows.
- Hover: subtle border/color change.
- Icon buttons use 50% border-radius.

### Icons
- Outline style (Lucide/Tabler style).
- stroke-width: 1.5px.
- Sizes: 24px (standard).

---

## Accessibility

- **Focus rings:** Visible dashed outline for keyboard navigation.
- **Reduced motion:** Respect `prefers-reduced-motion` media query.
- **Alt text:** Required for all images.

---

## Implementation Notes

- **No `<style>` in `.astro` files.** All styles in global.css or via Tailwind classes.
- **Tailwind v4:** Uses `@tailwindcss/vite` plugin (no `tailwind.config.js`).
- Tailwind utilities allowed for layout, but prefer unified CSS classes.
- Use CSS variables (e.g., `var(--foreground)`, `var(--accent)`) for theming.

---

## File Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── SidePanel.astro     (uses .side-panel, .side-panel-*)
│   │   ├── Navbar.astro        (uses .navbar, .nav-logos, .nav-links, .nav-link)
│   │   ├── RightMain.astro     (uses .main-content, .main-body)
│   │   └── Footer.astro        (uses .footer)
│   ├── content/
│   │   └── ContentHeader.astro
│   ├── home/
│   │   ├── WelcomeSection.astro (uses .welcome, .welcome-*)
│   │   ├── ExperienceSlider.astro (uses .experience, .experience-*)
│   │   ├── HomeImage.astro     (uses .home-image)
│   │   └── PhotoCarousel.astro (uses .carousel, .carousel-*)
│   ├── team/
│   │   └── MemberCard.astro    (uses .card-box, .member-*)
│   └── ui/
│       ├── BaseItemCard.astro  (uses .card, .card-title, .card-meta, .card-desc)
│       ├── Tag.astro          (uses .tag)
│       ├── BackLink.astro    (uses .back-link)
│       ├── ShareButtons.astro (uses .icon-btn)
│       └── Icon.astro
├── layouts/
│   ├── BaseLayout.astro
│   ├── BaseDetail.astro       (uses .prose, .page-title, .card-meta)
│   ├── BaseListing.astro      (uses .item-list, .page-header)
│   └── DevToolsLayout.astro
└── styles/
    └── global.css             (all unified classes)
```