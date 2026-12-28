"use client";

import { useEffect } from "react";
import { getCareerQuestCreativeEvent, type CareerQuestCreative, type CareerQuestPlacement } from "@/lib/careerquest-creative";

// Same GA4 property already loaded by the site's GTM. Queue through that tag, not a new tag.
const SITE_GA4 = "G-BSN7EZHGSW";
const EXPERIMENT = "careerquest_creative_20261211";

function queueGoogleEvent(event: string, params: Record<string, string>) {
  window.dataLayer = window.dataLayer || [];
  function gtag(..._args: [string, string, Record<string, string>]) {
    void _args;
    // eslint-disable-next-line prefer-rest-params -- Google tag consumes the arguments object.
    window.dataLayer!.push(arguments as unknown as Record<string, unknown>);
  }
  gtag("event", event, { ...params, send_to: SITE_GA4 });
}

export function attachCareerQuestCreativeTracker(slug: string, creative: CareerQuestCreative, placement: CareerQuestPlacement) {
  // Never enqueue experiment events from the isolated noindex preview.
  if (/^naru-pr-\d+-preview\.broad-fuchsia\.workers\.dev$/.test(location.hostname)) return;
  const popup = placement === "modal";
  const link = document.querySelector<HTMLAnchorElement>(popup
    ? ".reading-consultation-modal__banner-link[data-track-variant]"
    : "#careerquest-consultation > a[data-track-variant]");
  if (!link || link.dataset.trackArticle_slug !== slug) return;

  const image = link.querySelector("img");
  const modal = popup ? link.closest<HTMLDialogElement>("dialog") : null;
  const params = { article_slug: slug, placement, cta_variant: creative, experiment_id: popup ? "careerquest_popup_creative_20261228" : EXPERIMENT };
  let inView = false;
  let sentView = false;
  let sentClick = false;
  let observer: IntersectionObserver | undefined;
  function recordView() {
    if (sentView || !link?.isConnected || (popup && !modal?.open)) return;
    sentView = true;
    observer?.disconnect();
    queueGoogleEvent(getCareerQuestCreativeEvent(creative, placement, "view"), params);
  }
  function maybeRecordView() {
    if (inView && image?.complete && image.naturalWidth > 0) recordView();
  }
  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver(([entry]) => {
      inView = Boolean(entry?.isIntersecting && entry.intersectionRatio >= 0.5);
      maybeRecordView();
    }, { threshold: 0.5 });
    observer.observe(link);
    image?.addEventListener("load", maybeRecordView);
  }
  function recordClick() {
    if (popup && !modal?.open) return;
    recordView();
    if (sentClick) return;
    sentClick = true;
    queueGoogleEvent(getCareerQuestCreativeEvent(creative, placement, "click"), params);
  }
  link.addEventListener("click", recordClick);
  return () => {
    observer?.disconnect();
    image?.removeEventListener("load", maybeRecordView);
    link.removeEventListener("click", recordClick);
  };
}

export function CareerQuestCreativeTracker({ slug, creative, placement }: {
  slug: string;
  creative: CareerQuestCreative;
  placement: CareerQuestPlacement;
}) {
  useEffect(() => attachCareerQuestCreativeTracker(slug, creative, placement), [slug, creative, placement]);
  return null;
}
