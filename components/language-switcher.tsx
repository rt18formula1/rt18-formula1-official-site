"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/providers/language-provider";
import {
  LANGUAGES,
  LANGUAGE_MENU_LABEL,
  LANGUAGE_NATIVE_NAME,
  LANGUAGE_TAG,
  counterpartPath,
  pathInLanguage,
  type Language,
} from "@/lib/i18n";

function GlobeIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/**
 * Language dropdown: a "Language / 言語" box showing the current language
 * in its native name, opening a scrollable listbox of every supported
 * language (generated from LANGUAGES in lib/i18n.ts, so newly added
 * languages appear automatically). Selecting one navigates to the same
 * page in that language and remembers the choice.
 */
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { language, setLanguage } = useLanguage();
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const listboxId = useId();
  const currentIndex = LANGUAGES.indexOf(language);

  const close = (refocus = false) => {
    setOpen(false);
    setActiveIndex(-1);
    if (refocus) buttonRef.current?.focus();
  };

  const openMenu = (focusIndex: number) => {
    setOpen(true);
    setActiveIndex(focusIndex);
  };

  // Move focus to the active option while keyboard-navigating the menu.
  useEffect(() => {
    if (open && activeIndex >= 0) {
      optionRefs.current[activeIndex]?.focus();
    }
  }, [open, activeIndex]);

  // Close on outside click/tap.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const select = (next: Language) => {
    close();
    setLanguage(next);
  };

  const onButtonKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        openMenu(currentIndex);
      } else {
        setActiveIndex((prev) =>
          event.key === "ArrowDown"
            ? Math.min(prev + 1, LANGUAGES.length - 1)
            : Math.max(prev - 1, 0)
        );
      }
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      close(true);
    } else if (event.key === "Tab" && open) {
      close();
    }
  };

  const onOptionKeyDown = (event: React.KeyboardEvent, index: number) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex(Math.min(index + 1, LANGUAGES.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (index === 0) {
        close(true);
      } else {
        setActiveIndex(index - 1);
      }
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(LANGUAGES.length - 1);
    } else if (event.key === "Escape") {
      event.preventDefault();
      close(true);
    } else if (event.key === "Tab") {
      close();
    } else if (event.key === " ") {
      event.preventDefault();
      select(LANGUAGES[index]);
    }
    // Enter activates the focused option link natively via click.
  };

  return (
    <div ref={rootRef} className={`relative inline-block text-start ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={`${LANGUAGE_MENU_LABEL[language]}: ${LANGUAGE_NATIVE_NAME[language]}`}
        onClick={() => (open ? close() : openMenu(-1))}
        onKeyDown={onButtonKeyDown}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-black/15 bg-white px-3.5 py-2 text-sm font-bold text-black transition-colors hover:border-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
      >
        <GlobeIcon />
        <span className="whitespace-nowrap">
          <span className="sr-only">{LANGUAGE_MENU_LABEL[language]}: </span>
          <span lang={LANGUAGE_TAG[language]}>{LANGUAGE_NATIVE_NAME[language]}</span>
        </span>
        <ChevronIcon open={open} />
      </button>

      <div
        id={listboxId}
        role="listbox"
        aria-label={LANGUAGE_MENU_LABEL[language]}
        hidden={!open}
        className="absolute end-0 top-[calc(100%+8px)] z-50 max-h-[min(70vh,420px)] w-56 max-w-[calc(100vw-2rem)] overflow-y-auto overscroll-contain rounded-2xl border border-black/10 bg-white py-1.5 shadow-xl shadow-black/10"
      >
        {LANGUAGES.map((option, index) => {
          const selected = option === language;
          // Same page in the target language; pages without a localized
          // version switch the UI language in place (see setLanguage), so
          // their link points at that language's top page for new tabs.
          const href = counterpartPath(pathname, option) ?? pathInLanguage("/", option);
          return (
            <a
              key={option}
              ref={(el) => {
                optionRefs.current[index] = el;
              }}
              href={href}
              hrefLang={LANGUAGE_TAG[option]}
              lang={LANGUAGE_TAG[option]}
              role="option"
              aria-selected={selected}
              tabIndex={-1}
              onClick={(event) => {
                // Let modified clicks (new tab/window) follow the href.
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                select(option);
              }}
              onKeyDown={(event) => onOptionKeyDown(event, index)}
              className={`flex min-h-[44px] items-center justify-between gap-3 px-4 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:bg-black focus-visible:text-white ${
                selected
                  ? "bg-black/[0.04] font-black text-black"
                  : "font-medium text-gray-600 hover:bg-black/[0.04] hover:text-black"
              } ${activeIndex === index && !selected ? "bg-black/[0.04] text-black" : ""}`}
            >
              <span className="whitespace-nowrap tracking-normal">
                {LANGUAGE_NATIVE_NAME[option]}
              </span>
              {selected && <CheckIcon />}
            </a>
          );
        })}
      </div>
    </div>
  );
}
