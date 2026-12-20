import type { SiteConfig, ThemeConfig, SettingsConfig, UmamiAnalyticsConfig, AnalyticsConfig } from "../types";

export const SITE: SiteConfig = {
    website: "https://rrow15.github.io/Conflict-in-Religion-Laboratory/",
    author: "Conflict in Religion Laboratory",
    desc: "The Conflict in Religion Laboratory conducts interdisciplinary research on religion, psychology, history, and society.",
    title: "Conflict in Religion Laboratory",
    ogImage: "/images/core-logo.png",
    favicon: "/favicon.svg",
    lang: "en",
    // Shown beside the CORE logo. Put the logo in public/images/ and write its path
    // here, such as "/images/dlsu-logo.png". While empty, a placeholder is shown.
    university: {
        name: "De La Salle University",
        website: "https://www.dlsu.edu.ph/",
        logo: "",
    },
};

export const THEME_CONFIG: ThemeConfig = {
    lightAndDark: true,
    themeLight: "light_default",
    themeDark: "dark_notepad",
};

export const SETTINGS: SettingsConfig = {
    showRSSInFooter: true,
    addDevToolsInProduction: false,
};

const umami: UmamiAnalyticsConfig = {
    websiteId: "", // e.g., 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'
    src: "https://cloud.umami.is/script.js", // Default Umami cloud script URL
}

export const ANALYTICS: AnalyticsConfig = {
    // Google Analytics 4 Measurement ID (e.g., 'G-XXXXXXXXXX')
    ga4Id: "",
    // Umami Analytics configuration
    umami: umami
};
