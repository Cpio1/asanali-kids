"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLang } from "@/i18n";
import { whatsappLink } from "@/config/site";
import { NAV_SECTIONS, type SectionId } from "@/lib/sections";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";
import { LogoMark, Wordmark } from "./ui/Logo";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

/** Отслеживает раздел, который сейчас в центре экрана. */
function useActiveSection() {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    const targets = NAV_SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-42% 0px -52% 0px" },
    );
    targets.forEach((el) => io.observe(el));

    // На главном экране ни один пункт не выделяется
    const hero = document.getElementById("top");
    const heroIo = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActive(null);
      },
      { rootMargin: "-42% 0px -52% 0px" },
    );
    if (hero) heroIo.observe(hero);

    return () => {
      io.disconnect();
      heroIo.disconnect();
    };
  }, []);

  return active;
}

export function Header() {
  const { t, lang } = useLang();
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback(() => {
    setOpen(false);
    burgerRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
    <header
      data-lang-fade
      className={`fixed inset-x-0 top-0 z-50 h-[var(--header-h)] transition-[background-color,box-shadow] duration-300 ${
        scrolled || open
          ? "bg-white/90 shadow-[0_10px_30px_-18px_rgb(51_34_95/0.45)] backdrop-blur-md"
          : "bg-white/60 backdrop-blur-sm"
      }`}
    >
      <div className="container-x flex h-full items-center gap-2 min-[360px]:gap-3">
        <a
          href="#top"
          aria-label={t.common.homeAria}
          className="group -ml-1 flex min-h-11 shrink-0 items-center gap-2 rounded-2xl px-1"
        >
          <LogoMark className="size-9 min-[360px]:size-10 transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-12 group-hover:scale-110" />
          <Wordmark />
        </a>

        <nav aria-label={t.nav.mainNav} className="ml-auto hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {NAV_SECTIONS.map((id) => {
              const isActive = active === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative flex min-h-11 items-center whitespace-nowrap rounded-full px-2 text-[0.9rem] font-bold transition-colors duration-300 ${
                      isActive ? "bg-mist text-lavender-deep" : "text-plum-soft hover:bg-mist/70 hover:text-plum"
                    }`}
                  >
                    {t.nav[id]}
                    <span
                      aria-hidden
                      className={`absolute bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-sun transition-[transform,opacity] duration-500 ease-[var(--ease-spring)] ${
                        isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1.5 min-[360px]:gap-2 xl:ml-3">
          <LanguageSwitcher />
          <a
            href={whatsappLink(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary hidden min-h-11 px-5 py-2 text-[0.95rem] sm:inline-flex"
          >
            <WhatsAppIcon className="size-[18px]" />
            {t.nav.contactButton}
          </a>
          <button
            ref={burgerRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.menuClose : t.nav.menuOpen}
            className="grid size-11 place-items-center rounded-2xl bg-sun text-plum shadow-[0_6px_0_-2px_#f0b52f] transition-transform duration-300 active:scale-90 xl:hidden"
          >
            <span className="relative grid size-6 place-items-center">
              <Menu
                className={`absolute size-6 transition-[transform,opacity] duration-300 ${open ? "rotate-90 scale-50 opacity-0" : "opacity-100"}`}
                strokeWidth={2.6}
              />
              <X
                className={`absolute size-6 transition-[transform,opacity] duration-300 ${open ? "opacity-100" : "-rotate-90 scale-50 opacity-0"}`}
                strokeWidth={2.8}
              />
            </span>
          </button>
        </div>
      </div>
    </header>
    {/* Меню вне <header>: backdrop-filter шапки иначе ограничил бы position: fixed */}
    <MobileMenu open={open} onClose={closeMenu} active={active} />
    </>
  );
}
