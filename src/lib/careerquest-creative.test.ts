import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { getAdditionalReadingPopup } from "./career-consultation";
import { careerQuestCreativeCohorts, careerQuestPopupCreativeBySlug, getCareerQuestCreative, getCareerQuestPopupCreative, getCareerQuestCreativeEvent } from "./careerquest-creative";

describe("CareerQuest separate placement experiment", () => {
  it("retains the 26 original article cohorts", () => {
    expect(Object.values(careerQuestCreativeCohorts).map(x => x.length)).toEqual([7, 7, 6, 6]);
    expect(new Set(Object.values(careerQuestCreativeCohorts).flat()).size).toBe(26);
  });
  it("retains the four existing popup assignments and appends the new speech popup, without enrolling in inline", () => {
    expect(Object.values(careerQuestPopupCreativeBySlug)).toEqual(["front", "frame", "speech", "pixel", "speech"]);
    for (const [slug, creative] of Object.entries(careerQuestPopupCreativeBySlug)) {
      expect(getCareerQuestPopupCreative(slug)).toBe(creative);
      expect(getCareerQuestCreative(slug)).toBeNull();
    }
    expect(getCareerQuestPopupCreative("career-advisor-want-to-quit")).toBeNull();
  });
  it("binds the new article popup to an actual heading in the reader journey", () => {
    const copy = getAdditionalReadingPopup("customer-service-not-suited");
    expect(copy).not.toBeNull();
    const article = readFileSync(new URL("../../content/articles/customer-service-not-suited.md", import.meta.url), "utf8");
    expect(article).toContain(`## ${copy?.afterHeading}\n`);
    expect(getCareerQuestPopupCreative("customer-service-not-suited")).toBe("speech");
  });
  it("keeps the original event names and isolates all eight popup events", () => {
    for (const creative of ["front", "frame", "speech", "pixel"] as const) {
      for (const action of ["view", "click"] as const) {
        expect(getCareerQuestCreativeEvent(creative, "inline", action)).toBe(`careerquest_${action}_${creative}`);
        expect(getCareerQuestCreativeEvent(creative, "body_inline", action)).toBe(`careerquest_${action}_${creative}`);
        const name = getCareerQuestCreativeEvent(creative, "modal", action);
        expect(name).toBe(`careerquest_popup_${action}_${creative}`);
        expect(name.length).toBeLessThanOrEqual(40);
      }
    }
  });
});
