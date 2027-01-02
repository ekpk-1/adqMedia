import { describe, expect, it } from "vitest";
import { enquiryProperties, skipStudio } from "./analytics";

const enquiry = {
    name: "Rush",
    email: "rush@example.com",
    message: "White M3, free on weekends.",
    company: undefined,
    service: "pre-sale",
    project: "rushs-m3",
};

describe("enquiryProperties", () => {
    it("keeps only the service and whether it came from a project page", () => {
        expect(enquiryProperties(enquiry)).toEqual({ service: "pre-sale", fromProject: true });
    });

    it("labels an enquiry with no service or project", () => {
        expect(enquiryProperties({ ...enquiry, service: undefined, project: undefined })).toEqual({
            service: "none",
            fromProject: false,
        });
    });

    it("returns null when the honeypot is filled", () => {
        expect(enquiryProperties({ ...enquiry, company: "Acme" })).toBeNull();
    });
});

describe("skipStudio", () => {
    it("drops Studio page views", () => {
        expect(skipStudio({ type: "pageview", url: "https://www.adqmedia.au/studio" })).toBeNull();
        expect(skipStudio({ type: "pageview", url: "https://www.adqmedia.au/studio/structure/project" })).toBeNull();
    });

    it("keeps the public pages", () => {
        for (const path of ["/", "/info?project=rushs-m3#contact", "/work/studio-shoot"]) {
            const event = { type: "pageview", url: `https://www.adqmedia.au${path}` };
            expect(skipStudio(event)).toBe(event);
        }
    });
});
