"use client";

import { useLang } from "@/i18n";
import { LANGS, type Lang } from "@/i18n/types";

const LABELS: Record<Lang, { short: string; full: string }> = {
  kk: { short: "KZ", full: "Қазақша" },
  ru: { short: "RU", full: "Русский" },
};

/** Переключатель KZ / RU фиксированной ширины — интерфейс не «прыгает» при смене языка. */
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useLang();

  return (
    <div
      role="group"
      aria-label={t.nav.langLabel}
      className={`relative grid h-11 w-[92px] min-[360px]:w-[104px] shrink-0 grid-cols-2 rounded-full bg-mist p-1 shadow-[inset_0_0_0_1.5px_var(--color-lavender-soft)] ${className}`}
    >
      <span
        aria-hidden
        className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-lavender shadow-[0_4px_10px_-4px_rgb(125_95_216/0.8)] transition-transform duration-500 ease-[var(--ease-spring)]"
        style={{ transform: lang === "ru" ? "translateX(100%)" : "translateX(0)" }}
      />
      {LANGS.map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={active}
            aria-label={LABELS[code].full}
            onClick={() => setLang(code)}
            className={`relative z-10 rounded-full text-sm font-extrabold transition-colors duration-300 ${
              active ? "text-white" : "text-plum-soft hover:text-plum"
            }`}
          >
            {LABELS[code].short}
          </button>
        );
      })}
    </div>
  );
}
