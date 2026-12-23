"use client";

import { useEffect, useRef } from "react";
import { Phone } from "lucide-react";
import { useLang } from "@/i18n";
import { phones, whatsappLink } from "@/config/site";
import { NAV_SECTIONS, type SectionId } from "@/lib/sections";
import { scrollToSection } from "@/lib/scroll";
import { Star } from "./DecorativeShapes";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

const DOTS = ["#AA90ED", "#FFCE55", "#FFAA91", "#AA90ED", "#FFCE55", "#FFAA91", "#AA90ED", "#FFCE55"];

type Props = { open: boolean; onClose: () => void; active: SectionId | null };

/** Раскрывающееся меню для телефонов и планшетов. */
export function MobileMenu({ open, onClose, active }: Props) {
  const { t, lang } = useLang();
  const panelRef = useRef<HTMLDivElement>(null);

  // Блокировка прокрутки, закрытие по Escape и фокус на первом пункте
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const timer = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true }), 80);
    const onResize = () => {
      if (window.innerWidth >= 1280) onClose();
    };
    window.addEventListener("resize", onResize);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(timer);
    };
  }, [open, onClose]);

  const go = (event: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    event.preventDefault();
    onClose();
    // Ждём снятия блокировки прокрутки, затем плавно переходим к разделу
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToSection(id)));
  };

  return (
    <div
      id="mobile-menu"
      className={`fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 xl:hidden ${open ? "visible" : "invisible delay-500"}`}
      aria-hidden={!open}
      inert={!open}
    >
      {/* Фон: закрытие по нажатию */}
      <button
        type="button"
        tabIndex={-1}
        aria-label={t.nav.menuClose}
        onClick={onClose}
        className={`absolute inset-0 h-full w-full cursor-default bg-plum/30 backdrop-blur-[2px] transition-opacity duration-400 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        ref={panelRef}
        className={`relative mx-2 max-h-[calc(100dvh-var(--header-h)-12px)] origin-top overflow-y-auto overscroll-contain rounded-b-[36px] rounded-t-[20px] bg-white px-4 pb-5 pt-4 shadow-[0_30px_60px_-30px_rgb(51_34_95/0.6)] transition-[transform,opacity] duration-500 ease-[var(--ease-spring)] sm:mx-auto sm:max-w-md ${
          open ? "translate-y-0 scale-100 opacity-100" : "-translate-y-6 scale-[0.97] opacity-0"
        }`}
      >
        <Star className="absolute right-5 top-4 size-6" />
        <p className="px-2 pb-2 text-sm font-extrabold text-lavender-deep">{t.nav.menuTitle}</p>

        <nav aria-label={t.nav.mainNav}>
          <ul className="grid gap-1.5">
            {NAV_SECTIONS.map((id, i) => {
              const isActive = active === id;
              return (
                <li
                  key={id}
                  className={`transition-[transform,opacity] duration-500 ease-[var(--ease-spring)] ${
                    open ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
                  }`}
                  style={{ transitionDelay: open ? `${60 + i * 35}ms` : "0ms" }}
                >
                  <a
                    href={`#${id}`}
                    onClick={(e) => go(e, id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`flex min-h-12 items-center gap-3 rounded-2xl px-3 text-[1.06rem] font-extrabold transition-colors active:scale-[0.98] ${
                      isActive ? "bg-mist text-lavender-deep" : "text-plum hover:bg-mist/70"
                    }`}
                  >
                    <span
                      aria-hidden
                      className="size-3 shrink-0 blob-a"
                      style={{ background: DOTS[i], transform: `rotate(${i * 40}deg)` }}
                    />
                    {t.nav[id]}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-4 grid gap-2 border-t-2 border-dashed border-lavender-soft pt-4">
          <a href={whatsappLink(lang)} target="_blank" rel="noopener noreferrer" className="btn btn-wa w-full">
            <WhatsAppIcon />
            {t.contacts.whatsapp}
          </a>
          <div className="grid grid-cols-2 gap-2">
            {phones.map((p) => (
              <a
                key={p.tel}
                href={`tel:${p.tel}`}
                className="btn btn-ghost min-h-12 gap-1.5 px-2 text-[0.82rem] whitespace-nowrap"
              >
                <Phone className="size-4 shrink-0" aria-hidden />
                {p.display}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
