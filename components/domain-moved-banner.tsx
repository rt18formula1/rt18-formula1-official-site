"use client";
import { useState, useEffect } from "react";

const DISMISS_KEY = "rt18-domain-moved-rt18-formula1.meteora-cs.com-dismissed";

export function DomainMovedBanner() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (localStorage.getItem(DISMISS_KEY) === "1") {
      setVisible(false);
    }
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    localStorage.setItem(DISMISS_KEY, "1");
    setVisible(false);
  };

  return (
    <div className="sticky top-0 z-[60] flex items-center justify-center gap-3 bg-black px-4 py-2 text-center text-xs text-white sm:text-sm">
      <p>
        rt18-formula1-official-site.vercel.appからrt18-formula1.meteora-cs.comに変更されました
      </p>
      <button
        type="button"
        onClick={dismiss}
        aria-label="お知らせを閉じる"
        className="shrink-0 rounded-full px-2 py-0.5 text-base leading-none text-white/70 transition-colors hover:bg-white/10 hover:text-white"
      >
        ×
      </button>
    </div>
  );
}
