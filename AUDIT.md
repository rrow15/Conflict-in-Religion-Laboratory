# Site audit

Written 20 December 2026. This report only describes the site. No code was changed.

> **Progress:** the structural parts of steps 1 and 2, and steps 4 to 7, are done. The unused packages and the RSS on/off switch were left alone. Still open: three missing news images, the placeholder text (step 3) and steps 8 to 10 (in step 8, research, team and news are done). The rest of this report describes the site before these fixes, so some links and line numbers are out of date. Corners: the rounder 0.75rem style was kept on purpose and is now the global style.

## The short version

- The template's structure is still intact. You do not need a rebuild.
- Most of the drift is in the pages added later: **team, research, news, blog, about** and the **photo carousel**. They carry their own styles and text instead of using the template's shared styles and settings.
- A lot of the template's demo content is still public, including Claude Shannon's CV.
- Some things visitors can see are broken. Fix those first.

**How I checked.** I read the code and compared it with your first commit (`5b7a18b`), which is the untouched template. Node.js, the program that runs the site, was not found on this computer, so I could not build or view the site. Where I say "probably", please check by eye.

**Labels.** *(yours)* means it was added or changed after the template. *(template)* means it came that way.

**Words used below**

| Word | Meaning |
| :--- | :--- |
| Component | A reusable piece of a page, such as a card or the menu |
| Config | The settings files in `src/config/` |
| `global.css` | The one file where the template keeps its styles |
| Tailwind | Ready-made style names written in the page, such as `flex` or `mb-4` |
| Site prefix | `/Conflict-in-Religion-Laboratory`, which every address on your site must start with |

---

## Broken now

1. **Contact leads nowhere** *(yours)*. The menu links to `/contact` ([navigation.ts](src/config/navigation.ts#L10)), but no such page exists.
2. **Mission and Vision are empty on the home page** *(yours)*. `mission.md` was renamed to [mission-and-vision.md](src/content/bio/mission-and-vision.md), but the [home page](src/pages/index.astro#L8) still looks for `mission`. [vision.md](src/content/bio/vision.md) has no text. The new file seems meant to cover both.
3. **Blog titles probably don't show in the blog list** *(yours)*. A `>` is missing at the end of [line 57](src/pages/blog/index.astro#L57).
4. **Four images are missing** *(yours)*.
   - Bea's photo: the file is `bea-maloles.JPG`, but [the profile](src/content/team/beatrice-maloles.md) asks for `.jpg`. Windows ignores the difference. GitHub Pages does not.
   - Three news items name images that don't exist: [congrats.md](src/content/news/congrats.md), [excursion.md](src/content/news/excursion.md) and [newprojects.md](src/content/news/newprojects.md).
5. **A news story never appears** *(yours)*. [pmlepassers.md](src/pmlepassers.md), about the licensure exam passers, is in `src/` instead of `src/content/news/`.
6. **Some links skip the site prefix** *(mostly template)*, so they go to the wrong address:
   - "Go back" on publication pages ([adapters.ts](src/utils/adapters.ts#L30))
   - results on tag pages ([[tag].astro](src/pages/tags/[tag].astro#L39))
   - RSS and dev tools buttons ([Footer.astro](src/components/layout/Footer.astro#L24)), and the links inside the RSS feed ([rss.xml.ts](src/pages/rss.xml.ts#L14))
   - the browser-tab icon ([site.ts](src/config/site.ts#L10), [BaseLayout.astro](src/layouts/BaseLayout.astro#L57))
   - previous/next and share links on the old `/posts` pages
7. **The menu doesn't highlight the current page** *(template)*. It compares addresses without the site prefix ([Navbar.astro](src/components/layout/Navbar.astro#L41)).
8. **All five social icons open Facebook** *(yours)*, even the ones drawn as GitHub, Mail, Google Scholar, ORCID and LinkedIn ([social.ts](src/config/social.ts)).
9. **Placeholder text is public** *(yours)*: "CONTENT HERE" on both publications, "Your article begins here." on both blog posts, and "yea yea." on [Arrow's profile](src/content/team/arrow-paquera.md).
10. **Link previews and search details are wrong** *(template)*. The preview image is set to `shannon.webp`, which doesn't exist ([site.ts](src/config/site.ts#L8)). The hidden information for search engines calls the lab a "Person" and "Professor" ([BaseLayout.astro](src/layouts/BaseLayout.astro#L43)).

---

## 1. Unused template leftovers

### Pages that are public but not in your menu

Removing a page from the menu does not remove it from the site. People and search engines can still reach these:

| Address | What it shows |
| :--- | :--- |
| `/cv` | Claude Shannon's CV |
| `/talks`, `/teaching`, `/projects` | Claude Shannon's demo items |
| `/tags` | Your topics mixed with Shannon's |
| `/dev-tools` | Design testing pages, also linked from the footer |
| `/posts` | The template's blog. It shows the same posts as your `/blog` |
| `/about` *(yours)* | The home page text again, without the carousel |

### Files nothing uses

| File | Note |
| :--- | :--- |
| [Gallery.astro](src/components/content/Gallery.astro) *(yours)* | Despite its name, an unfinished copy of the research page |
| [ContentLinks.astro](src/components/content/ContentLinks.astro) *(template)* | Never used |
| [src/content/bio.md](src/content/bio.md) | Replaced by the `src/content/bio/` folder |
| [src/content/backup/](src/content/backup/) | Old demo posts and an old About text. The site doesn't read it |
| `public/shannon.jpg` | Demo portrait |
| `public/images/jesus.png` | The launch story uses the different copy in `images/news/` |
| `public/images/news/marge.jpg` | Not mentioned anywhere |
| `src/content/news/papconrecap.jpg` | Exact duplicate. The site uses the one in `public/images/news/` |
| `src/assets/icons/ExternalLink.svg` *(template)* | Never used |

[example_contents/](example_contents/) is also not part of the site, but its samples are handy when adding content. I would keep it.

Two installed packages are unused: `@astrojs/mdx` *(yours)* and `@fontsource-variable/inter` *(template)*.

A few `global.css` classes are unused too, such as `btn-sm`, `divider` and `icon-sm`. They are harmless, so leave them.

### Settings that do nothing

- `showTagsInNavbar` and `showRSSInFooter` in [site.ts](src/config/site.ts#L21) are never read *(template)*. RSS is set to "off" but still shows.
- The on/off switches in [pages.ts](src/config/pages.ts) don't affect the menu *(template)*. The menu checks `active`, but the setting is called `isActive` ([Navbar.astro](src/components/layout/Navbar.astro#L30)).

### Demo content

- **Nine joke team members are public**: Ballerina Cappuccina, Bombardino Crocodilo, Brr Brr Patapim, Cappuccino Assassino, Frigo Camelo, Lirilì Larilà, Skibidi Toilet, Tralalero Tralala and Tung Tung Tung Sahur.
- Two research projects list `ballerina-cappuccina` as a researcher: [religion-nonreligion.md](src/content/research/religion-nonreligion.md) and [religious-pluralism.md](src/content/research/religious-pluralism.md).
- The two blog posts are identical. One is named `1Psychology-of-religion copy.md`.
- Some news may be sample text. Check `congrats`, `example`, `excursion`, `newmembs`, `newprojects`, `newras` and `thesiscong`. `example` and `newras` are nearly the same story.

---

## 2. Styles outside the template's approach

**The template's rule:** styles go in [global.css](src/styles/global.css) or are written as Tailwind classes. Pages should not contain their own `<style>` sections.

### Where the rule is broken

Nine files you added have their own `<style>` section:

- [PhotoCarousel.astro](src/components/home/PhotoCarousel.astro#L111)
- [MemberCard.astro](src/components/team/MemberCard.astro#L34)
- [team/index.astro](src/pages/team/index.astro#L98) and [team/[slug].astro](src/pages/team/[slug].astro#L104)
- [research/index.astro](src/pages/research/index.astro#L41) and [research/[slug].astro](src/pages/research/[slug].astro#L51)
- [blog/index.astro](src/pages/blog/index.astro#L84) and [blog/[slug].astro](src/pages/blog/[slug].astro#L88)
- [news/index.astro](src/pages/news/index.astro#L94)

There is also one style written directly on the [logo link](src/components/layout/Navbar.astro#L11).

The template breaks its own rule in a few places: the theme colours in the layouts, the tags page, the share buttons and dev tools. Leave the theme colours alone, because they make light and dark mode work.

### Where they conflict

| Conflict | Effect |
| :--- | :--- |
| **Fixed greys.** `#ddd` and `#666` are used in the team and research pages instead of theme colours | They don't adapt to dark mode. The `#666` text is hard to read on the dark background (contrast about 2.8 to 1; the design guide asks for 7 to 1) |
| **Shadows and lifting cards** on team and research | The design guide says "NO drop shadows. Ever." |
| **Rounded corners** of 8, 10, 12 and 14px | The guide uses 4px (`0.25rem`) |
| **Page titles** | Team, research and news lists use the shared `page-title`. Profiles and project pages use a much smaller heading. Blog articles use a bigger one |
| **Page widths** of 850, 900, 950 and 1050px | On a desktop only about 808px is available, so these do nothing there |
| **Article text.** The blog page changes the shared `prose` style | Blog articles are spaced differently from publications |
| **Tags.** The blog draws its own pill-shaped tags | They look different from tags elsewhere and can't be clicked |
| **Cards.** Team, research, news and blog each have their own | Four designs instead of one shared look |

### Why Tailwind sometimes seems to be ignored

When `global.css` and a Tailwind class disagree, `global.css` wins. Two examples:

- All links are underlined in `global.css`, so Tailwind's `no-underline` has no effect. That is probably why the logo needed its own inline style.
- `gap-1` to `gap-4` are redefined in `global.css` with twice Tailwind's normal spacing.

This comes from the template. Don't change it now, because existing pages depend on it.

### Something to check by eye

You moved the menu to the full width of the page. Both it and the sidebar stay in place as you scroll, so the menu probably covers the top of the sidebar.

---

## 3. Formatting and naming

**Names visitors see**
- The lab is a "Laboratory" in the sidebar and a "Research Group" in page titles and most text.
- Browser titles name the lab twice: "News | CORE | Conflict in Religion Research Group". Your pages add "CORE", then the layout adds the full name.
- Research pages show researchers as `arrow-paquera`, not "Arrow Paquera".

**How pages are written**
- Template pages read their title and subtitle from [pages.ts](src/config/pages.ts). Yours have the text typed into the page, and team, research and news are missing from that file.
- The unused blog subtitle in `pages.ts` still says "Thoughts on physics, philosophy, and music."
- The template names its detail pages `[id].astro`. Yours are `[slug].astro`. Both work.
- The code that formats dates is repeated in three places in blog and news. The template has one version in [adapters.ts](src/utils/adapters.ts#L3), which shows only month and year.

**File names**
- Content names mix styles: `gpt3docdarren.md`, `newmembs.md`, `religion-conflict.md`. The template uses lowercase words with hyphens.
- Images include `01-.png`, `2photo.webp` and `bea-maloles.JPG`. Elena Cruz's photo is `ena-cruz.jpg`.

**Leftover code**
- A test message prints on every build ([research/index.astro](src/pages/research/index.astro#L7)).
- An unrelated import, probably added by the editor ([PhotoCarousel.astro](src/components/home/PhotoCarousel.astro#L58)).
- Commented-out code in [LeftSidebar.astro](src/components/layout/LeftSidebar.astro#L15) and [blog/index.astro](src/pages/blog/index.astro#L90).
- An unfinished news filter that cannot work on this kind of site ([news/index.astro](src/pages/news/index.astro#L11)).

**Spacing**
- Indentation is uneven in [BaseLayout.astro](src/layouts/BaseLayout.astro#L219), [blog/[slug].astro](src/pages/blog/[slug].astro#L88) and [team/[slug].astro](src/pages/team/[slug].astro#L104). This affects reading only, not the site.

**Large images**
- `jan-domingo.jpg` and `journalreadingclub.jpg` are about 1.7 MB each. Shrinking them would make those pages load faster.

---

## 4. Documentation that no longer matches

**[README.md](README.md)** still describes the template, not your lab:
- The title, screenshot, live demo and copying instructions are the template author's.
- The main setup guide link is broken. The guide moved to `src/content/backup/`.
- It lists `npm run format`, which doesn't exist *(template)*.
- It says the biography is `bio.md`. The site now uses the `bio/` folder.
- It says page switches turn sections off everywhere. They don't affect the menu.
- It doesn't mention team, research, news, the photo gallery folder, or that changes to `main` publish automatically to GitHub Pages.

**[AGENTS.md](AGENTS.md)** (instructions for AI tools) is mostly right. Its content list lacks team, research, news and bio. Its "no `<style>`" rule is correct; your newer pages just don't follow it.

**[DESIGN-GUIDE.md](DESIGN-GUIDE.md)** is still a good rulebook, with some outdated details:
- It says page titles are `1.5rem`. You changed them to between `2rem` and `3rem`.
- It puts the menu inside the right column. You moved it across the top.
- It describes a sidebar photo, which you have hidden.
- It doesn't cover team, research, news or the carousel.

---

## Decisions only you can make

1. Is the official name "Laboratory" or "Research Group"?
2. Should Contact be a page, an email link, or removed?
3. Which team members and news items are real?
4. Which social accounts does the lab have?
5. Should Roderick Main's overview stay under your Publications? Your award-winning 2026 conversion paper is not listed there.
6. Are the awards on Darren's profile right? They are identical to Bea's, including "Magna Cum Laude".

---

## Cleanup steps

**Before you start:** install Node.js 22.12 or newer, then run `npm install` once. After each step:

1. Run `npm run build`. It should finish without errors.
2. Run `npm run preview` and look at the pages listed.
3. Save the step as its own commit, so it is easy to undo.

Work on a separate branch. Anything pushed to `main` is published.

| # | Step | How to test |
| :-- | :--- | :--- |
| 1 | **Fix what is plainly broken.** Add the missing `>`, show the Mission and Vision text, rename Bea's photo, move `pmlepassers.md` into `news/`, and fix or remove the three missing images and the Contact link | Open Home, Blog, Team and News, and click every menu item |
| 2 | **Fix links that skip the site prefix**, the menu highlight and the preview image. Leave `/posts` for step 6 | Open a publication and click "Go back". Try a tag, the RSS button and the tab icon |
| 3 | **Replace or remove your placeholder content**: joke members, sample news, "CONTENT HERE", the duplicate post and the social links | Read through Team, Research, News, Blog and Publications |
| 4 | **Remove the Shannon demo.** Delete his talks, teaching and projects files. In `pages.ts`, set those sections and `cv` to `isActive: false`. Set `addDevToolsInProduction` to `false`. Make the menu and RSS switches work | `/cv` and `/talks` no longer show Shannon, `/tags` lists only your topics, and the footer has no dev tools button |
| 5 | **Delete the unused files** listed in section 1. First move the setup guide out of `backup/` if you want it | The build passes and the site looks the same |
| 6 | **Keep one blog and one About.** Point RSS and tag results to `/blog`, then delete the `/posts` and `/about` pages. Keep the `src/content/posts/` folder, because it holds your posts | Open a post from the blog, from a tag and from RSS |
| 7 | **Move page titles into `pages.ts`** for team, research, news and blog, and remove the extra "CORE" | Check each page heading and browser tab |
| 8 | **Move styles into `global.css`**, one area at a time: research, team, news, blog, carousel. Use theme colours and drop the shadows | Compare that area before and after, in light and dark mode and on a phone-sized window |
| 9 | **Tidy up.** Use one lab name, remove leftover code, fix spacing and rename odd files | The build passes and images still appear |
| 10 | **Update the README, AGENTS.md and the design guide** | Follow the README from the top and see if it works |

**Take care with step 8.** A style inside a page affects only that page. Once in `global.css`, it affects the whole site. Give general names such as `.status`, `.tags`, `.meta`, `.dot` and plain `section` or `h2` a specific name first, such as `.research-status`.

If you only have time for a little, do steps 1 to 4. They fix everything a visitor is likely to notice.
