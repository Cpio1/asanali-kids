"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/i18n";
import { whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

/** Плавающая кнопка WhatsApp — появляется после главного экрана. */
export function FloatingWhatsApp() {
  const { t, lang } = useLang();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappLink(lang)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.floating.aria}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`fixed bottom-[max(16px,env(safe-area-inset-bottom))] right-4 z-30 grid size-14 place-items-center rounded-full bg-wa text-white shadow-[0_14px_30px_-10px_rgb(18_140_74/0.8)] transition-[transform,opacity] duration-500 ease-[var(--ease-spring)] hover:scale-105 active:scale-90 sm:right-6 ${
        visible ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-6 scale-75 opacity-0"
      }`}
    >
      <span aria-hidden className="anim-pulse absolute inset-0 rounded-full bg-wa/50" />
      <WhatsAppIcon className="relative size-7" />
    </a>
  );
}
