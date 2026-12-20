import type { PagesConfig } from "../types";

export const PAGES: PagesConfig = {
    home: {
        title: "About",
        subtitle: "",
        isActive: true,
    },
    team: {
        title: "Our Team",
        subtitle: "Meet the researchers, students, and collaborators of CORE.",
        isActive: true,
    },
    research: {
        title: "Current Research Projects",
        subtitle: "Explore the ongoing research projects conducted by CORE.",
        isActive: true,
    },
    news: {
        title: "News",
        subtitle: "Updates, activities, and celebrations from CORE.",
        isActive: true,
    },
    blog: {
        title: "Blog",
        subtitle: "Reflections, research notes, and perspectives from CORE.",
        isActive: true,
    },
    publications: {
        title: "Publications",
        subtitle: "A collection of research papers and scientific articles.",
        isActive: true,
    },
    talks: {
        title: "Talks & Presentations",
        subtitle: "Public lectures, colloquia, and conference presentations.",
        isActive: false,
    },
    projects: {
        title: "Code & Projects",
        subtitle: "Open source contributions and technological experiments.",
        isActive: false,
    },
    teaching: {
        title: "Teaching",
        subtitle: "Academic courses and educational materials.",
        isActive: false,
    },
    tags: {
        title: "Tags",
        subtitle: "Explore content by topic.",
        isActive: true,
    },
    cv: {
        title: "Curriculum Vitae",
        subtitle: "Academic and professional history.",
        isActive: false,
    },
    contact: {
        title: "Contact",
        subtitle: "Get in touch with the CORE lab.",
        isActive: true,
    },
};
