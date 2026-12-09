"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { CAREER_CONSULTATION_URL } from "@/lib/career-consultation";
import { CAREER_CONSULTATION_OPERATOR } from "@/lib/site-operator";

export function ReadingConsultationPopup({ slug }: { slug: string }) {
  const heading = useId();
  const panel = useId();
  const [eligible, setEligible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const storeKey = `naru-reading-cta-closed-v2:${slug}`;

  useEffect(() => {
    const demo = /^naru-pr-\d+-preview\.broad-fuchsia\.workers\.dev$/.test(location.hostname)
      && new URLSearchParams(location.search).get("popup") === "1";
    if (demo) {
      const show = requestAnimationFrame(() => {
        setEligible(true);
        setExpanded(true);
      });
      return () => cancelAnimationFrame(show);
    }
    try {
      if (sessionStorage.getItem(storeKey)) return;
    } catch { /* Private browsing: retain dismissal in this mount. */ }
    const body = document.querySelector(".reading-reference-sheet .article-reading");
    const inline = document.getElementById("careerquest-consultation");
    if (!body || !inline) return;
    let frame = 0;
    const check = () => {
      frame = 0;
      const visibleHeight = Math.min(innerHeight, visualViewport?.height ?? innerHeight);
      const bounds = body.getBoundingClientRect();
      // Keep a broad display window from the lead to when the end banner is prominent.
      const lead = bounds.top + Math.min(112, bounds.height * 0.18);
      const readStarted = scrollY >= 48 && lead <= visibleHeight * 0.68;
      setEligible(readStarted && inline.getBoundingClientRect().top > visibleHeight * 0.55);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    const size = new ResizeObserver(schedule);
    size.observe(body);
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    visualViewport?.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      visualViewport?.removeEventListener("resize", schedule);
    };
  }, [storeKey]);

  function dismiss() {
    setDismissed(true);
    setExpanded(false);
    try { sessionStorage.setItem(storeKey, "1"); } catch { /* No persistence available. */ }
  }

  return eligible && !dismissed ? (
    <div className="reading-cta-dock" data-expanded={expanded} data-nosnippet="">
      <button
        ref={trigger}
        className="reading-cta-trigger"
        type="button"
        aria-expanded={expanded}
        aria-controls={panel}
        onClick={() => {
          setExpanded(true);
          requestAnimationFrame(() => close.current?.focus({ preventScroll: true }));
        }}
      >キャリア相談</button>
      <section
        id={panel}
        className="reading-cta-panel"
        aria-labelledby={heading}
        onKeyDown={(event) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          if (expanded && !matchMedia("(min-width: 1200px)").matches) {
            setExpanded(false);
            requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
          } else dismiss();
        }}
      >
        <button ref={close} type="button" aria-label="相談の案内を閉じる" className="reading-cta-close" onClick={dismiss}>×</button>
        {/* Reuse the existing consultation illustration without fitting or cropping it. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/cta/career-consultation-talk.webp" alt="" width="768" height="512" decoding="async" />
        <div className="reading-cta-copy">
          <p id={heading}>今の経験を活かせる仕事を探したい方へ</p>
          <a
            className="reading-cta-action"
            href={CAREER_CONSULTATION_URL}
            rel="nofollow sponsored noreferrer"
            data-track-event="cta_click"
            data-track-cta_kind="career_consultation"
            data-track-article_slug={slug}
            data-track-placement="floating"
            data-track-variant="reading_reference_popup"
          >相談できる日を見る <span aria-hidden="true">→</span></a>
          <small>相談・職業紹介：{CAREER_CONSULTATION_OPERATOR}<br /><Link href="/privacy#career-consultation">予約情報の取り扱い</Link></small>
        </div>
      </section>
    </div>
  ) : null;
}
