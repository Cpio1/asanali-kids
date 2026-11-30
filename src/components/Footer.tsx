"use client";

import { ArrowUp, MapPin, Phone } from "lucide-react";
import { useLang } from "@/i18n";
import { kindergarten, phones } from "@/config/site";
import { NAV_SECTIONS } from "@/lib/sections";
import { LogoMark, Wordmark } from "./ui/Logo";

export function Footer({ year }: { year: number }) {
  const { t, lang } = useLang();
  const f = t.footer;

  return (
    <footer data-lang-fade className="relative mt-10 bg-plum pb-24 pt-12 text-white sm:pb-10">
      {/* Волнистый край */}
      <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 -top-[39px] h-10 w-full">
        <path d="M0 60V30c120-26 240-26 360 0s240 26 360 0 240-26 360 0 240 26 360 0v30z" fill="#33225F" />
        <path d="M0 30c120-26 240-26 360 0s240 26 360 0 240-26 360 0 240 26 360 0" stroke="#FFCE55" strokeWidth="4" fill="none" opacity=".8" />
      </svg>

      <div className="container-x grid gap-8 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <a href="#top" aria-label={t.common.homeAria} className="inline-flex min-h-11 items-center gap-2 rounded-2xl">
            <LogoMark className="size-10" />
            <Wordmark className="[&>span:first-child]:text-white [&>span:last-child]:text-sun" />
          </a>
          <p className="mt-2 font-bold text-white/90">{kindergarten.name[lang]}</p>
          <p className="mt-3 flex gap-2 text-sm leading-relaxed text-white/75">
            <MapPin className="mt-0.5 size-4 shrink-0 text-peach" aria-hidden />
            {kindergarten.address[lang]}
          </p>
        </div>

        <nav aria-label={f.sections}>
          <h2 className="text-sm font-extrabold text-sun">{f.sections}</h2>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 text-[0.95rem]">
            {NAV_SECTIONS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-flex min-h-10 items-center text-white/85 transition-colors hover:text-sun">
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-extrabold text-sun">{f.contacts}</h2>
          <ul className="mt-2 grid gap-1">
            {phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="inline-flex min-h-11 items-center gap-2 font-extrabold text-white transition-colors hover:text-sun">
                  <Phone className="size-4 text-peach" aria-hidden />
                  {p.display}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-x mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-5 text-sm text-white/70 sm:flex-row">
        <p>
          © {year} {kindergarten.name[lang]}. {f.rights}
        </p>
        <a href="#top" className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 font-bold text-white/85 hover:text-sun">
          <ArrowUp className="size-4" aria-hidden />
          {f.toTop}
        </a>
      </div>
    </footer>
  );
}
