"use client";

import { useEffect, useId, useRef, useState, type MouseEvent, type ReactNode } from "react";
import type { Heading } from "@/lib/articles";
import styles from "./FloatingTableOfContents.module.css";

export function FloatingTableOfContents({
  headings,
  children,
}: {
  headings: Heading[];
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector("a")?.focus({ preventScroll: true });

    function dismissOnOutsideClick(event: PointerEvent) {
      const target = event.target;
      if (target instanceof Node && !panel.current?.contains(target) && !button.current?.contains(target)) {
        setOpen(false);
      }
    }

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      setOpen(false);
      button.current?.focus({ preventScroll: true });
    }

    document.addEventListener("pointerdown", dismissOnOutsideClick);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOnOutsideClick);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [open]);

  function followHeading(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    // Preserve the native fragment link, scroll position, and browser history.
    setOpen(false);
    const heading = document.getElementById(id);
    if (!heading) return;
    if (!heading.hasAttribute("tabindex")) heading.tabIndex = -1;
    requestAnimationFrame(() => heading.focus({ preventScroll: true }));
  }

  if (headings.length === 0 && !children) return null;

  return (
    <div className={styles.dock} data-naru-toc-open={open ? "true" : undefined}>
      {headings.length > 0 && (
        <>
          {open && (
            <nav id={panelId} ref={panel} className={styles.panel} aria-label="フローティング目次">
              <p className={styles.title}>この記事の目次</p>
              <ol className={styles.list}>
                {headings.map(({ id, text }, index) => (
                  <li key={id}>
                    <a href={`#${id}`} onClick={(event) => followHeading(event, id)}>
                      <span aria-hidden="true">{index + 1}.</span>
                      <span>{text}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <button
            ref={button}
            type="button"
            className={styles.button}
            aria-label={open ? "目次を閉じる" : "目次を開く"}
            aria-expanded={open}
            aria-controls={open ? panelId : undefined}
            onClick={() => setOpen((value) => !value)}
          >
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M9 6h11M9 12h11M9 18h11M4 6h.1M4 12h.1M4 18h.1" />}
            </svg>
            <span>目次</span>
          </button>
        </>
      )}
      {children}
    </div>
  );
}
