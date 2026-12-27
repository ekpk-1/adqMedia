import { afterEach, describe, expect, it, vi } from "vitest";
import { withDraftProjects, withDraftSettings } from "./copyPreview";

const settings = {
    email: "hello@example.com",
    info: { statement: "Published", still: { src: "/still.jpg" } },
    services: [{ id: "pre-sale", title: "Pre-sale photography", pitch: "Published" }],
};
const projects = [
    { slug: "marcs-ek", title: "Marc's EK", info: null },
    { slug: "r32", title: "R32", info: null },
];

afterEach(() => vi.unstubAllEnvs());

describe("copy preview", () => {
    it("leaves published copy alone in production, even with the flag set", () => {
        vi.stubEnv("NODE_ENV", "production");
        vi.stubEnv("COPY_PREVIEW", "1");
        expect(withDraftSettings(settings)).toBe(settings);
        expect(withDraftProjects(projects)).toBe(projects);
    });

    it("is off in development without the flag", () => {
        vi.stubEnv("NODE_ENV", "development");
        vi.stubEnv("COPY_PREVIEW", "");
        expect(withDraftSettings(settings)).toBe(settings);
    });

    it("shows the published copy when the switch is on old", () => {
        vi.stubEnv("NODE_ENV", "development");
        vi.stubEnv("COPY_PREVIEW", "1");
        expect(withDraftSettings(settings, "old")).toBe(settings);
        expect(withDraftProjects(projects, "old")).toBe(projects);
    });

    it("replaces only the drafted text", () => {
        vi.stubEnv("NODE_ENV", "development");
        vi.stubEnv("COPY_PREVIEW", "1");
        const draft = withDraftSettings(settings);
        expect(draft.info.statement).not.toBe("Published");
        expect(draft.info.still).toEqual(settings.info.still);
        expect(draft.email).toBe(settings.email);
        expect(draft.services[0].title).toBe("Pre-sale photography");
        expect(settings.info.statement).toBe("Published");

        const [marc, r32] = withDraftProjects(projects);
        expect(marc.info.lead).toContain("Marc");
        expect(r32).toBe(projects[1]);
    });
});
