# Conflict in Religion Laboratory (CORE) website

The website of the Conflict in Religion Laboratory at De La Salle University.

**Live site:** https://rrow15.github.io/Conflict-in-Religion-Laboratory/

Pages are written as simple text files (Markdown). Most updates mean adding or editing one file, with no programming.

## Where to change things

| To change... | Go to |
| :--- | :--- |
| Home page text and pictures | `src/content/home/` |
| Lab description (side panel and footer) | The top of `src/content/bio/about.md` |
| Studies in the Get involved panel | The `study` part of a file in `src/content/research/` |
| Contact details and "Joining the lab" | `src/content/bio/contact.md` |
| Team members | `src/content/team/` |
| Research projects | `src/content/research/` |
| Publications | `src/content/publications/` |
| News | `src/content/news/` |
| Blog posts | `src/content/posts/` |
| Home page photos | `public/gallery/` (shown in file name order) |
| Other photos | `public/images/` |
| Largest photo size in News and Blog | `MAX_SIZE` in `src/utils/photoSize.ts` |
| Page titles, or turning a page on or off | `src/config/pages.ts` |
| Menu links | `src/config/navigation.ts` |
| DLSU logo and link | `university` in `src/config/site.ts` |
| Social links | `src/config/social.ts` |
| Site name and description | `src/config/site.ts` |
| Colours | `src/config/themes.ts` (the green welcome: `--welcome-bg` in `src/styles/global.css`) |
| Fonts, spacing, cards and corners | `src/styles/global.css` |

## Adding content

Copy an existing file in the same folder, rename it, and edit it. The part between the `---` lines holds the details. The text goes below it.

**Rules that prevent most problems**
- Name files in lowercase with hyphens, such as `new-award.md`. Avoid spaces.
- Write dates as `"2026-12-31"`, with the quotation marks.
- Photo names must match exactly, including capital letters and `.jpg` or `.png`.
- Photo paths start with `/images/`, which means the `public/images/` folder.
- Resize photos to about 800 pixels wide. Much bigger ones look jagged when shrunk, and much smaller ones look blurry.
- Keep photos under about 500 KB so pages load quickly.

### News

```yaml
---
title: "CORE wins an award"
date: "2026-12-31"
type: "Celebration"
image: "/images/news/award.jpg"
---

Write the story here.
```

`type` must be one of `Announcement`, `Events & Activities`, `Celebration` or `Congratulations`. `image` is optional.

### Team member

```yaml
---
name: "Full Name"
group: "graduate"
position: "Graduate Researcher"
affiliation: "Conflict in Religion Laboratory"
photo: "/images/team/full-name.jpg"
short_bio: "One or two sentences for the Team page card."
interests:
  - "First interest for the card"
  - "Second interest for the card"
research:
  - "Full list of interests, for the profile page"
order: 5
---

Write the biography here.
```

- `group` must be one of `director`, `staff` (Lab Staff), `graduate` (Graduate Researchers), `undergraduate` (Undergraduate Researchers), `graduate-member`, `undergraduate-member`, `affiliate` or `alumni`.
- `order` sets the position within the group. Lower numbers come first.
- `short_bio` and `interests` are only for the card on the Team page. Keep to one or two of each. If you leave them out, the card uses `summary` and the first two `research` items.
- The text below the `---` and the `research` list appear on the person's profile page.
- You can also add lists for `education`, `current_projects`, `selected_publications` and `awards`.

### Research project

```yaml
---
title: "Project title"
summary: "One or two sentences for the card."
status: "Planning"
researchers:
  - "arrow-paquera"
featured: true
order: 5
---

Describe the project here.
```

- `status` must be one of `Planning`, `Data Collection`, `Analysis`, `Writing`, `Published` or `Completed`.
- `researchers` uses the file names in `src/content/team/`, without `.md`. The page shows the person's name and links to their profile.
- **`featured: true` is needed** for the project to appear on the Research page.

#### Opening or closing a call for participants

Add this above the second `---` in the project's file:

```yaml
study:
  open: true
  summary: "One or two sentences about taking part."
  who: "Who can join"
  time: "How long it takes"
  signup_url: "https://link-to-the-form"
```

`time` and `signup_url` can be left out. Without a link, the panel says "Sign-up link coming soon."

It appears in the **Get involved** panel on every page, with a link to the project. To close the call, change `open` to `false`. The news and blog items in the panel update by themselves.

### Home page section

Each file in `src/content/home/` is one section. In `welcome.md`, `eyebrow` is the small greeting and `title` is the lab name. The lowest `order` is the green welcome section. Add `gallery: true` to show the photo gallery beside the text instead of one picture.

```yaml
---
title: "Why conflict?"
order: 2
image: "/images/why-conflict.jpg"
image_alt: "Short description of the photo"
---

Write the text here.
```

Without `image`, a dashed placeholder box is shown.

Add `layout: "center"` for a key section with no picture, centred and larger (see `why-conflict.md`). Add `layout: "quote"` to show a section as a quote across the page, with the `title` as its source. See `verse.md`.

`experience.md` uses `layout: "slider"`: its `title` is a question answered by tapping one of five dots, and each answer brings up a reply and then facts, one at a time. Edit the five answers, replies and facts in that file. Check the source before changing a fact. Nothing visitors choose is saved.

### Publications and blog posts

See `example_contents/publication.md` and `example_contents/post.md` for samples.

Give a publication `external_url` (the DOI or publisher link) and, if there is one, `free_url` (a free-to-read link). The "Read paper" button uses `free_url` when it is there, otherwise `external_url`.

In a publication's `author` list, wrap lab members in double stars to show them in bold, for example `author: "**Darren Dumaop**, Jane Smith"`.

## Viewing the site on your computer

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
npm install
npm run dev
```

Run `npm install` once. Then `npm run dev` starts a preview that updates as you edit. Open http://localhost:4321/Conflict-in-Religion-Laboratory/

| Command | What it does |
| :--- | :--- |
| `npm run dev` | Starts a live preview |
| `npm run build` | Builds the finished site and reports errors |
| `npm run preview` | Shows the finished site after a build |

## Publishing

Anything pushed to the `main` branch is published to GitHub Pages automatically. To make a larger change safely, work on another branch, check it in the preview, and then merge it into `main`.

If something is wrong, such as an unknown news `type`, the build stops and the live site stays as it was. The error appears in the repository's **Actions** tab on GitHub.

## How the project is organized

```text
public/              Photos, logo and icons
src/
  content/           All text content
  config/            Site settings
  content.config.ts  Which details each content type can have
  pages/             One folder per page
  layouts/           The frame around each page
  components/        Reusable pieces, such as cards and the menu
  styles/global.css  All shared styles
  types/, utils/     Supporting code
example_contents/    Samples to copy, and the template's original guide
```

Design rules are in [DESIGN-GUIDE.md](DESIGN-GUIDE.md). Instructions for AI tools are in [AGENTS.md](AGENTS.md).

## Credits

Built with [Astro](https://astro.build/) and [Tailwind CSS](https://tailwindcss.com/), from the [Academic Portfolio Astro](https://github.com/rubzip/academic-portfolio-astro) template by Rubén Gijón. Released under the MIT License. See [LICENSE](LICENSE).
