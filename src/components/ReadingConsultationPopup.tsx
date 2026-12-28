"use client";

import { useEffect, useId, useRef } from "react";
import Link from "next/link";
import { CAREER_CONSULTATION_URL } from "@/lib/career-consultation";
import { CAREER_CONSULTATION_OPERATOR } from "@/lib/site-operator";
import { getCareerQuestPopupCreative } from "@/lib/careerquest-creative";
import { CareerQuestCreativeTracker } from "./CareerQuestCreativeTracker";

export function ReadingConsultationPopup({ slug, afterHeadingId, copy }: {
  slug: string;
  afterHeadingId?: string;
  copy?: { titleLines: readonly [string, string]; description: string };
}) {
  const heading = useId();
  const description = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const storageKey = afterHeadingId
    ? "naru-consultation-modal-v1:expanded-pages"
    : `naru-consultation-modal-v1:${slug}`;
  const popupCreative = copy ? getCareerQuestPopupCreative(slug) ?? "front" : null;
  const popupImageHeight = popupCreative === "front" || popupCreative === "pixel" ? 786 : 864;
  const titleLines = copy?.titleLines ?? ["今の経験を活かせる", "次の職場を探したい方へ"];

  useEffect(() => {
    const modal = dialog.current;
    if (!modal || typeof modal.showModal !== "function") return;
    const previewDemo = /^naru-pr-\d+-preview\.broad-fuchsia\.workers\.dev$/.test(location.hostname)
      && new URLSearchParams(location.search).get("popup") === "1";
    if (!previewDemo) {
      try { if (sessionStorage.getItem(storageKey)) return; } catch { /* Storage may be unavailable. */ }
    }

    const body = document.querySelector(".reading-reference-sheet .article-reading");
    const inline = document.getElementById("careerquest-consultation");
    const afterHeading = afterHeadingId ? document.getElementById(afterHeadingId) : null;
    if (!body || (afterHeadingId ? !afterHeading || !body.contains(afterHeading) : !inline)) return;
    let frame = 0;
    let shown = false;
    const check = () => {
      frame = 0;
      if (shown || modal.open) return;
      const h = Math.min(innerHeight, visualViewport?.height ?? innerHeight);
      const bounds = body.getBoundingClientRect();
      const midArticleVisible = scrollY > 64 && bounds.top + bounds.height * 0.55 <= h * 0.68;
      if (!previewDemo && (!midArticleVisible ||
        (afterHeading && afterHeading.getBoundingClientRect().bottom > h * 0.28) ||
        (inline && inline.getBoundingClientRect().top < h * 0.5) ||
        document.querySelector('[data-naru-toc-open="true"]'))) return;
      if (!previewDemo) {
        try { if (sessionStorage.getItem(storageKey)) return; } catch { /* Storage may be unavailable. */ }
      }
      modal.showModal();
      shown = true;
      if (!previewDemo) {
        try { sessionStorage.setItem(storageKey, "1"); } catch { /* Once in this mount. */ }
      }
    };
    const schedule = () => {
      if (!frame && !shown) frame = requestAnimationFrame(check);
    };
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    document.addEventListener("click", schedule, true);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      document.removeEventListener("click", schedule, true);
      if (modal.open) modal.close();
    };
  }, [afterHeadingId, storageKey]);

  return (
    <dialog
      ref={dialog}
      className={copy ? "reading-consultation-modal reading-consultation-modal--approved-banner" : "reading-consultation-modal"}
      aria-labelledby={heading}
      aria-describedby={description}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      {copy ? (
        <div className="reading-consultation-modal__banner" data-nosnippet="">
          <button autoFocus type="button" aria-label="相談の案内を閉じる" className="reading-consultation-modal__close" onClick={() => dialog.current?.close()}>×</button>
          <h2 id={heading} className="sr-only">{titleLines.join(" ")}</h2>
          <a
            className="reading-consultation-modal__banner-link"
            href={CAREER_CONSULTATION_URL}
            rel="nofollow sponsored noreferrer"
            data-track-event="cta_click"
            data-track-cta_kind="career_consultation"
            data-track-article_slug={slug}
            data-track-placement="modal"
            data-track-variant={`reading_${popupCreative}_modal`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/images/cta/careerquest-alt-${popupCreative}.webp`} alt="キャリアクエストで次のキャリアを見つける。キャリア相談できる日を見る" width="1536" height={popupImageHeight} loading="lazy" decoding="async" />
          </a>
          {popupCreative && <CareerQuestCreativeTracker key={`${slug}:modal`} slug={slug} creative={popupCreative} placement="modal" />}
          <div className="reading-consultation-modal__content">
            <p id={description}>{copy.description}</p>
            <small>相談・職業紹介：{CAREER_CONSULTATION_OPERATOR}<br /><Link href="/privacy#career-consultation">予約情報の取り扱い</Link></small>
          </div>
        </div>
      ) : (
      <div className="reading-consultation-modal__grid" data-nosnippet="">
        <button autoFocus type="button" aria-label="相談の案内を閉じる" className="reading-consultation-modal__close" onClick={() => dialog.current?.close()}>×</button>
        <div className="reading-consultation-modal__visual">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/cta/career-consultation-talk.webp" alt="" width="768" height="512" loading="lazy" decoding="async" />
        </div>
        <div className="reading-consultation-modal__content">
          <h2 id={heading}><span>{titleLines[0]}</span><span>{titleLines[1]}</span></h2>
          <p id={description}>今の仕事で続けたいことや、次の職場で変えたいことを、キャリア相談で一緒に整理できます。</p>
          <a
            className="reading-consultation-modal__action"
            href={CAREER_CONSULTATION_URL}
            rel="nofollow sponsored noreferrer"
            data-track-event="cta_click"
            data-track-cta_kind="career_consultation"
            data-track-article_slug={slug}
            data-track-placement="modal"
            data-track-variant="reading_reference_modal"
          >相談できる日を見る <span aria-hidden="true">→</span></a>
          <small>相談・職業紹介：{CAREER_CONSULTATION_OPERATOR}<br /><Link href="/privacy#career-consultation">予約情報の取り扱い</Link></small>
        </div>
      </div>
      )}
    </dialog>
  );
}
