"use client";

import { useLang } from "@/i18n";

/** Ссылка для клавиатурной навигации: видна только при фокусе. */
export function SkipLink() {
  const { t } = useLang();
  return (
    <a
      href="#main"
      className="fixed left-3 top-3 z-[80] -translate-y-24 rounded-full bg-plum px-5 py-3 font-extrabold text-white transition-transform focus:translate-y-0"
    >
      {t.common.skip}
    </a>
  );
}
