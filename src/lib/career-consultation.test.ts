import { describe, expect, it } from "vitest";
import { CAREER_CONSULTATION_URL, getCareerConsultationEndCopy, getCareerConsultationPrompt } from "./career-consultation";

describe("転職相談会のパイロット", () => {
  it("承認済みのTimeRexページには読者情報を付けない", () => {
    const url = new URL(CAREER_CONSULTATION_URL);
    expect(url.origin).toBe("https://timerex.net");
    expect(url.pathname).toBe("/s/aikawa20030403_ca5a/b518b54f");
    expect(url.search).toBe("");
  });

  it("退職後と求人比較の記事だけに掲載する", () => {
    expect(getCareerConsultationPrompt("after-resignation-first-week")).toBeTruthy();
    expect(getCareerConsultationPrompt("like-work-but-want-to-leave-company")).toBeTruthy();
    expect(getCareerConsultationPrompt("contractor-how-to-quit")).toBeNull();
    expect(getCareerConsultationPrompt("__proto__")).toBeNull();
  });
});


it("the informational articles get a single article-end variant and no sidebar prompt", () => {
  for (const slug of ["backdoor-economy", "ses-company-bankruptcy", "contractor-client-bankruptcy", "ses-explained"]) {
    expect(getCareerConsultationEndCopy(slug)?.description).toBeTruthy();
    expect(getCareerConsultationPrompt(slug)).toBeNull();
  }
  expect(getCareerConsultationEndCopy("after-resignation-first-week")).toBeNull();
  expect(getCareerConsultationEndCopy("contractor-how-to-quit")).toBeNull();
  expect(getCareerConsultationEndCopy("__proto__")).toBeNull();
});
