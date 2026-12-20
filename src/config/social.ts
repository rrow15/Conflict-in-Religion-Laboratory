import type { SocialLink } from "../types";

export const SOCIALS: SocialLink[] = [
    {
        name: "Facebook",
        href: "https://www.facebook.com/conflictinreligion",
        linkTitle: "Conflict in Religion on Facebook",
        isActive: true,
    },
];

// Maps a SOCIALS name to its icon file in src/assets/icons/
export const SOCIAL_ICONS: Record<string, string> = {
    Facebook: "Facebook",
    Github: "Github",
    Mail: "Mail",
    LinkedIn: "LinkedIn",
    "Google Scholar": "GoogleScholar",
    ORCID: "ORCID",
    RSS: "RSS",
};
