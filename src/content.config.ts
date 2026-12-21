import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'zod';

const publications = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/publications" }),
    schema: z.object({
        title: z.string(),
        author: z.string().optional(),
        date: z.string().optional(),
        journal: z.string().optional(),
        external_url: z.string().optional(),
        image: z.string().optional(),
        description: z.string().optional(),
        tags: z.array(z.string()).optional(),
        featured: z.boolean().default(false),
        order: z.number().default(999),
    }),
});

const talks = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/talks" }),
    schema: z.object({
        title: z.string(),
        date: z.string().optional(),
        event: z.string().optional(),
        external_url: z.string().optional(),
        description: z.string().optional(),
        tags: z.array(z.string()).optional(),
        image: z.string().optional(),
    }),
});

const news = defineCollection({
    loader: glob({
        pattern: "**/*.md",
        base: "./src/content/news",
    }),
    schema: z.object({
        title: z.string(),
        date: z.string(),
        type: z.enum([
            "Announcement",
            "Events & Activities",
            "Celebration",
            "Congratulations",
        ]),
        image: z.string().optional(),
    }),
});

const posts = defineCollection({
    loader: glob({
        pattern: "**/*.md",
        base: "./src/content/posts",
    }),
    schema: z.object({
        title: z.string(),
        date: z.string(),
        description: z.string().optional(),
        author: z.string().optional(),
        tags: z.array(z.string()).optional(),
        external_url: z.string().optional(),
        image: z.string().optional(),
    }),
});

const teaching = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/teaching" }),
    schema: z.object({
        title: z.string(),
        institution: z.string().optional(),
        description: z.string().optional(),
        tags: z.array(z.string()).optional(),
        external_url: z.string().url().optional(),
    }),
});

const bio = defineCollection({
    loader: glob({
        pattern: "**/*.md",
        base: "./src/content/bio",
    }),
    schema: z.object({
        name: z.string().optional(),
        institution: z.string().optional(),
        shortBio: z.string().optional(),
    }),
});

const home = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/home" }),
    schema: z.object({
        title: z.string(),
        // Small line above the title (welcome section only)
        eyebrow: z.string().optional(),
        order: z.number(),
        image: z.string().optional(),
        image_alt: z.string().optional(),
        // true shows the photo gallery here instead of a single picture
        gallery: z.boolean().default(false),
        // "topic": picture beside text. "center": no picture, centred and larger.
        // "quote": a band across the page, with the title shown as the source.
        layout: z.enum(["topic", "center", "quote"]).default("topic"),
    }),
});

const projects = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
    schema: z.object({
        title: z.string(),
        description: z.string().optional(),
        tags: z.array(z.string()).optional(),
        external_url: z.string().optional(),
        image: z.string().optional(),
    }),
});

const cv = defineCollection({
    loader: glob({ pattern: "cv.md", base: "./src/content" }),
    schema: z.object({
        name: z.string(),
        title: z.string(),
        experience: z.array(z.object({
            role: z.string(),
            institution: z.string(),
            period: z.string(),
            description: z.string(),
        })).optional(),
        education: z.array(z.object({
            degree: z.string(),
            institution: z.string(),
            period: z.string(),
            thesis: z.string().optional(),
            description: z.string().optional(),
        })).optional(),
    }),
});

const team = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/team" }),
    schema: z.object({
        name: z.string(),

        group: z.enum([
            "director",
            "graduate",
            "undergraduate",
            "affiliate",
            "alumni",
        ]),

        position: z.string(),

        affiliation: z.string(),

        pronouns: z.string().optional(),

        office: z.string().optional(),

        photo: z.string(),

        // Team page card: 1-2 sentences and 1-2 interests.
        // If left out, the card uses summary and the first two research items.
        short_bio: z.string().optional(),

        interests: z.array(z.string()).optional(),

        summary: z.string().optional(),

        research: z.array(z.string()).optional(),

        education: z.array(z.string()).optional(),

        current_projects: z.array(z.string()).optional(),

        selected_publications: z.array(
            z.object({
                citation: z.string(),
                url: z.string().optional(),
            })
        ).optional(),

        awards: z.array(z.string()).optional(),

        email: z.string().optional(),

        website: z.string().optional(),

        scholar: z.string().optional(),

        orcid: z.string().optional(),

        github: z.string().optional(),

        linkedin: z.string().optional(),

        cv: z.string().optional(),

        featured: z.boolean().default(false),

        order: z.number().default(999),
    }),
});

const research = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/research" }),
    schema: z.object({
        title: z.string(),

        summary: z.string(),

        status: z.enum([
            "Planning",
            "Data Collection",
            "Analysis",
            "Writing",
            "Published",
            "Completed",
        ]),

        researchers: z.array(z.string()).optional(),

        // Call for participants, shown in the Get involved panel while open is true
        study: z.object({
            open: z.boolean(),
            summary: z.string(),
            who: z.string(),
            time: z.string().optional(),
            signup_url: z.string().url().optional(),
        }).optional(),

        featured: z.boolean().default(false),

        order: z.number().default(999),
    }),
});

export const collections = {
    publications,
    talks,
    posts,
    projects,
    cv,
    teaching,
    team,
    research,
    bio,
    home,
    news
};