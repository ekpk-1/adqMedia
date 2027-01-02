// Vercel records custom events on Pro only. On Hobby the page views still work.
export const ENQUIRY_EVENT = "Enquiry sent";

/**
 * What a sent enquiry reports to analytics. Never the name, email or message.
 * The API answers "ok" to honeypot spam so bots don't retry, so null here means don't count it.
 */
export function enquiryProperties({ company, service, project }) {
    if (company) return null;
    return { service: service ?? "none", fromProject: Boolean(project) };
}

/** Alex editing in Studio isn't a visitor. */
export function skipStudio(event) {
    return /^\/studio(\/|$)/.test(new URL(event.url).pathname) ? null : event;
}
