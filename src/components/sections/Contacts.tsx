"use client";

import { MapPin, Navigation, Phone } from "lucide-react";
import { useLang } from "@/i18n";
import { kindergarten, map, phones, whatsappLink } from "@/config/site";
import { Cloud, Sparkle, Star } from "../DecorativeShapes";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

/** Стилизованная карта-иллюстрация (используется, пока нет ссылки для встраивания). */
function MapArt() {
  return (
    <svg aria-hidden viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <rect width="400" height="300" fill="#F8F3FF" />
      <path d="M-10 210c80-40 150 20 230-20s120-60 190-30" stroke="#fff" strokeWidth="34" fill="none" />
      <path d="M120-10c-10 90 40 150 20 320" stroke="#fff" strokeWidth="26" fill="none" />
      <path d="M-10 80h420" stroke="#fff" strokeWidth="18" />
      <path d="M290-10v320" stroke="#fff" strokeWidth="16" />
      <path d="M-10 210c80-40 150 20 230-20s120-60 190-30" stroke="#E6DCFB" strokeWidth="3" strokeDasharray="10 10" fill="none" />
      <rect x="20" y="104" width="78" height="62" rx="18" fill="#FFF1C9" />
      <rect x="160" y="100" width="104" height="54" rx="22" fill="#FFE3DA" />
      <rect x="310" y="102" width="70" height="70" rx="35" fill="#E6DCFB" />
      <rect x="160" y="236" width="110" height="50" rx="20" fill="#E6DCFB" />
      <rect x="20" y="10" width="80" height="50" rx="16" fill="#E6DCFB" />
      <rect x="310" y="10" width="80" height="54" rx="20" fill="#FFF1C9" />
      <circle cx="56" cy="250" r="26" fill="#FFF1C9" />
    </svg>
  );
}

export function Contacts() {
  const { t, lang } = useLang();
  const c = t.contacts;

  return (
    <section id="contacts" aria-labelledby="contacts-title" className="relative isolate overflow-hidden bg-mist py-14 lg:py-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Cloud className="anim-drift absolute right-[4%] top-8 w-24" />
        <Star className="absolute bottom-14 left-[4%] size-6" />
        <div className="blob-a absolute -left-24 top-1/3 size-64 bg-peach-soft/60" />
      </div>

      <div className="container-x">
        <div className="text-center lg:text-left">
          <p className="reveal eyebrow">
            <MapPin className="size-4" aria-hidden /> {c.eyebrow}
          </p>
          <h2 id="contacts-title" className="reveal section-title mt-2" style={{ "--d": "60ms" } as React.CSSProperties}>
            {c.title}
          </h2>
          <p className="reveal mt-2 text-plum-soft" style={{ "--d": "100ms" } as React.CSSProperties}>
            {c.text}
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_1.05fr] lg:gap-8">
          {/* Контактные данные */}
          <div className="grid gap-4">
            <div className="reveal shape-pebble flex items-start gap-4 bg-white p-5" style={{ "--d": "120ms" } as React.CSSProperties}>
              <span className="blob-b grid size-12 shrink-0 place-items-center bg-peach-soft text-peach-deep">
                <MapPin className="size-6" aria-hidden />
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-extrabold text-lavender-deep">{c.address}</h3>
                <address className="mt-1 not-italic font-bold leading-snug text-plum">{kindergarten.address[lang]}</address>
              </div>
            </div>

            <div className="reveal rounded-[18px_40px_18px_40px] bg-white p-5" style={{ "--d": "180ms" } as React.CSSProperties}>
              <h3 className="flex items-center gap-2 text-sm font-extrabold text-lavender-deep">
                <Phone className="size-4" aria-hidden /> {c.phones}
              </h3>
              <ul className="mt-3 grid gap-3">
                {phones.map((p) => (
                  <li key={p.tel} className="flex flex-wrap items-center gap-2.5">
                    <a href={`tel:${p.tel}`} className="mr-auto min-h-11 content-center text-[1.15rem] font-black text-plum hover:text-lavender-deep">
                      {p.display}
                    </a>
                    <a href={`tel:${p.tel}`} className="btn btn-ghost min-h-11 px-4 py-2 text-sm">
                      <Phone className="size-4" aria-hidden />
                      {c.call}
                    </a>
                    <a
                      href={whatsappLink(lang, p.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${c.whatsapp}: ${p.display}`}
                      className="btn btn-wa size-11 min-h-11 p-0"
                    >
                      <WhatsAppIcon />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={whatsappLink(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal btn btn-wa w-full sm:w-fit"
              style={{ "--d": "240ms" } as React.CSSProperties}
            >
              <WhatsAppIcon />
              {c.whatsapp}
            </a>
          </div>

          {/* Карта */}
          <div
            className="reveal relative min-h-[260px] overflow-hidden rounded-[40px_18px_40px_18px] bg-white shadow-[0_22px_44px_-30px_rgb(51_34_95/0.6)] ring-[5px] ring-white lg:min-h-[330px]"
            style={{ "--d": "160ms" } as React.CSSProperties}
          >
            {map.embedUrl ? (
              <iframe
                src={map.embedUrl}
                title={c.mapTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
            ) : (
              <>
                <MapArt />
                <div className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2">
                  <span aria-hidden className="anim-pulse absolute left-1/2 top-[85%] size-10 -translate-x-1/2 rounded-full bg-lavender/40" />
                  <span className="anim-pin relative block">
                    <span className="grid size-14 -rotate-45 place-items-center rounded-[50%_50%_50%_6px] bg-lavender-deep text-white shadow-lg">
                      <MapPin className="size-6 rotate-45" aria-hidden />
                    </span>
                  </span>
                </div>
                <Sparkle className="absolute right-[18%] top-[18%] size-4" color="#FFAA91" />
                <div className="absolute inset-x-4 bottom-4 flex flex-col items-center gap-3 rounded-[24px] bg-white/95 p-4 text-center sm:flex-row sm:text-left">
                  <p className="flex-1 text-sm font-bold text-plum-soft">
                    <span className="block text-base font-black text-plum">{c.mapTitle}</span>
                    {c.mapHint}
                  </p>
                  <a href={map.twoGisUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sun shrink-0">
                    <Navigation className="size-[18px]" aria-hidden />
                    {c.open2gis}
                  </a>
                </div>
              </>
            )}
          </div>
          {map.embedUrl && (
            <a href={map.twoGisUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sun w-fit lg:col-start-2">
              <Navigation className="size-[18px]" aria-hidden />
              {c.open2gis}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
