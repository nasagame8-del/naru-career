import { afterEach, describe, expect, it, vi } from "vitest";
import { attachCareerQuestCreativeTracker } from "./CareerQuestCreativeTracker";

function fixture({ popup = true, preview = false } = {}) {
  const dataLayer: unknown[] = [];
  const modal = { open: false };
  const image = Object.assign(new EventTarget(), { complete: false, naturalWidth: 0 });
  const link = Object.assign(new EventTarget(), {
    isConnected: true,
    dataset: { trackArticle_slug: "article" },
    querySelector: () => image,
    closest: () => modal,
  });
  let callback: ((entries: { isIntersecting: boolean; intersectionRatio: number }[]) => void) | undefined;
  class MockObserver {
    constructor(cb: typeof callback) { callback = cb; }
    observe() {}
    disconnect() {}
  }
  const doc = { querySelector: vi.fn(() => link) };
  vi.stubGlobal("window", { dataLayer, IntersectionObserver: MockObserver });
  vi.stubGlobal("document", doc);
  vi.stubGlobal("IntersectionObserver", MockObserver);
  vi.stubGlobal("location", { hostname: preview ? "naru-pr-123-preview.broad-fuchsia.workers.dev" : "naru-career.com" });
  const cleanup = attachCareerQuestCreativeTracker("article", "frame", popup ? "modal" : "inline");
  const names = () => dataLayer.map(entry => Array.from(entry as ArrayLike<unknown>)[1]);
  const visible = (ratio: number) => callback?.([{ isIntersecting: ratio > 0, intersectionRatio: ratio }]);
  const loadImage = () => { image.complete = true; image.naturalWidth = 1536; image.dispatchEvent(new Event("load")); };
  return { dataLayer, modal, link, cleanup, names, visible, loadImage, doc };
}

afterEach(() => vi.unstubAllGlobals());

describe("CareerQuest modal impressions and clicks", () => {
  it("does not count a closed dialog, unloaded art, or less than 50% visibility", () => {
    const f = fixture();
    f.visible(1);
    f.link.dispatchEvent(new Event("click"));
    expect(f.names()).toEqual([]);
    f.modal.open = true;
    f.visible(0.4);
    f.loadImage();
    expect(f.names()).toEqual([]);
    f.visible(0.5);
    f.visible(1);
    expect(f.names()).toEqual(["careerquest_popup_view_frame"]);
    f.link.dispatchEvent(new Event("click"));
    f.link.dispatchEvent(new Event("click"));
    expect(f.names()).toEqual(["careerquest_popup_view_frame", "careerquest_popup_click_frame"]);
    expect(Array.from(f.dataLayer[1] as ArrayLike<unknown>)[2]).toMatchObject({ placement: "modal", cta_variant: "frame", article_slug: "article", experiment_id: "careerquest_popup_creative_20261228" });
    f.cleanup?.();
  });
  it("counts a click-first impression once and does not mix inline metrics", () => {
    const f = fixture({ popup: false });
    f.link.dispatchEvent(new Event("click"));
    f.loadImage();
    f.visible(1);
    expect(f.names()).toEqual(["careerquest_view_frame", "careerquest_click_frame"]);
    expect(Array.from(f.dataLayer[1] as ArrayLike<unknown>)[2]).toMatchObject({ placement: "inline", experiment_id: "careerquest_creative_20261211" });
    f.cleanup?.();
  });
  it("never sends preview experiment events", () => {
    const f = fixture({ preview: true });
    f.modal.open = true;
    f.visible(1);
    f.loadImage();
    f.link.dispatchEvent(new Event("click"));
    expect(f.names()).toEqual([]);
    expect(f.doc.querySelector).not.toHaveBeenCalled();
  });
});
