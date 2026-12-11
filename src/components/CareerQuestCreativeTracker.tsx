"use client";

import { useEffect } from "react";
import type { CareerQuestCreative } from "@/lib/careerquest-creative";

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

export function CareerQuestCreativeTracker({ slug, creative, placement }: {
  slug: string;
  creative: CareerQuestCreative;
  placement: "inline" | "body_inline";
}) {
  useEffect(() => {
    const link = document.querySelector<HTMLAnchorElement>("#careerquest-consultation > a[data-track-variant]");
    if (!link || link.dataset.trackArticle_slug !== slug) return;

    const image = link.querySelector("img");
    const params = { article_slug: slug, placement, cta_variant: creative, experiment_id: EXPERIMENT };
    let inView = false;
    let sentView = false;
    let sentClick = false;
    let observer: IntersectionObserver | undefined;
    function recordView() {
      if (sentView || !link?.isConnected) return;
      sentView = true;
      observer?.disconnect();
      queueGoogleEvent(`careerquest_view_${creative}`, params);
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
      recordView();
      if (sentClick) return;
      sentClick = true;
      queueGoogleEvent(`careerquest_click_${creative}`, params);
    }
    link.addEventListener("click", recordClick);
    return () => {
      observer?.disconnect();
      image?.removeEventListener("load", maybeRecordView);
      link.removeEventListener("click", recordClick);
    };
  }, [slug, creative, placement]);
  return null;
}
