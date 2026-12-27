// Draft copy for review on a local dev server. It never runs in production.
// Set COPY_PREVIEW=1 in .env.development.local to see it over the published copy.
// Facts and open questions are in copy-facts.md. TK marks a fact Alex still has to supply.

const SETTINGS_DRAFT = {
    info: {
        statement: "Alex Quach photographs and films cars in Melbourne. He looks for spots you won't find on Google Maps.",
        facts: [
            { value: "2024", label: "Freelance since" },
            { value: "500+", label: "Dealership listings shot" },
            { value: "9", label: "Workshops and brands" },
            { value: "Photo + film", label: "Shot on his own gear" },
        ],
    },
    clientsHeading: "Who Alex has shot for.",
    formCopy: {
        directLine: null,
    },
};

const SERVICE_DRAFTS = {
    "pre-sale": {
        pitch: "A full set of photos for your listing, so buyers can see the car properly before they message you. Alex has shot more than 500 listings for dealerships.",
    },
    social: {
        pitch: "Photos and a reel you can post or run as ads. That can be a customer's car, a before and after, an install or a sales video. Alex has shot for DetailX, TruTint and KA Autosport.",
    },
};

const PROJECT_DRAFTS = {
    "marcs-ek": {
        lead: "Marc brings his EK down from Sydney for Black Label. Alex has shot it in Melbourne two years running.",
        body: "In 2026 Alex went up to Sydney and shot it with Marc's S2000. Marc let him drive the S2000 to the location.",
    },
    "jetts-gt3": {
        lead: "Jett's Porsche 911 GT3 in Metallic Midnight Green. Alex couldn't find a bad angle on it.",
    },
    "n8s-evo": {
        lead: "Nathan's Evo 8 by the water at sunrise, December 2024.",
        body: "Alex shot it again at night in 2025, after Nathan fitted a new Voltex wing setup. It's one of the few night shoots he's done.",
    },
    "top-secret-gtr": {
        lead: "Two Top Secret GT-Rs out on a cruise together.",
        body: "It was Alex's first time using a wide angle lens, and it worked well for getting both cars in the frame.",
    },
    "max-gt3-rs": {
        lead: "Max's black Porsche 911 GT3 RS.",
        body: "Alex filmed it in bright sun. The 12-second reel starts at the back, moves in on the rear wing and ends on the whole car outside a dark building.",
    },
};

/** Set by the Old/New switch on the local site. Missing means new. */
export const COPY_COOKIE = "copy-preview";

export function copyPreviewOn() {
    return process.env.NODE_ENV === "development" && process.env.COPY_PREVIEW === "1";
}

export function withDraftSettings(settings, showing = "new") {
    if (!copyPreviewOn() || showing === "old") return settings;
    return {
        ...settings,
        ...SETTINGS_DRAFT,
        info: { ...settings.info, ...SETTINGS_DRAFT.info },
        services: settings.services.map((service) => ({ ...service, ...SERVICE_DRAFTS[service.id] })),
    };
}

export function withDraftProjects(projects, showing = "new") {
    if (!copyPreviewOn() || showing === "old") return projects;
    return projects.map((project) =>
        PROJECT_DRAFTS[project.slug] ? { ...project, info: PROJECT_DRAFTS[project.slug] } : project
    );
}
