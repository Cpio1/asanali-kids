"use client";

import Image from "next/image";
import { Users } from "lucide-react";
import { useLang } from "@/i18n";
import { asset, groups, kindergarten, whatsappLink } from "@/config/site";
import { groupPhotos } from "@/lib/media";
import { Cloud, Sparkle, Star } from "../DecorativeShapes";
import { Mascot } from "../ui/Mascot";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

/** «Растущие» кубики 2 → 5: каждый следующий выше — ребёнок растёт. */
const BLOCKS = [
  { h: "h-[42%]", bg: "bg-peach", shadow: "#e8775a", shape: "rounded-[22px_22px_14px_14px]" },
  { h: "h-[58%]", bg: "bg-sun", shadow: "#f0b52f", shape: "rounded-[28px_14px_14px_14px]" },
  { h: "h-[74%]", bg: "bg-lavender", shadow: "#7d5fd8", shape: "rounded-[14px_30px_14px_14px]" },
  { h: "h-[90%]", bg: "bg-lavender-soft", shadow: "#aa90ed", shape: "rounded-[30px_30px_14px_14px]" },
];

/** Мягкие формы и наклоны фото групп — в стиле «кубиков» выше. */
const PHOTO_FRAMES = [
  "rounded-[32px_14px_32px_14px] lg:-rotate-[1.5deg]",
  "rounded-[14px_32px_14px_32px] lg:rotate-[1deg] lg:translate-y-3",
  "rounded-[28px] lg:-rotate-[0.8deg]",
  "rounded-[32px_32px_14px_14px] lg:rotate-[1.4deg] lg:translate-y-3",
];
const PHOTO_BG = ["bg-peach-soft", "bg-sun-soft", "bg-lavender-soft", "bg-white"];

export function Groups() {
  const { t, lang } = useLang();
  const g = t.groups;
  const ages = Array.from({ length: kindergarten.ageTo - kindergarten.ageFrom + 1 }, (_, i) => kindergarten.ageFrom + i);

  return (
    <section id="groups" aria-labelledby="groups-title" className="relative isolate overflow-hidden bg-mist py-14 lg:py-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Cloud className="anim-drift absolute left-[3%] top-8 w-24 opacity-90" />
        <Cloud className="anim-drift-r absolute bottom-10 right-[44%] hidden w-20 lg:block" />
        <div className="blob-a absolute -bottom-24 -left-20 size-64 bg-lavender-soft/70" />
      </div>

      <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <div className="text-center lg:text-left">
          <p className="reveal eyebrow">
            <Users className="size-4" aria-hidden /> {g.eyebrow}
          </p>
          <h2 id="groups-title" className="reveal section-title mt-2" style={{ "--d": "60ms" } as React.CSSProperties}>
            {g.title}
          </h2>

          {/* Акцент на возрасте */}
          <div
            className="reveal relative mx-auto mt-6 flex w-fit items-center gap-4 rounded-[40px_18px_40px_18px] bg-white py-4 pl-5 pr-6 text-left shadow-[0_18px_40px_-26px_rgb(51_34_95/0.6)] lg:mx-0"
            style={{ "--d": "120ms" } as React.CSSProperties}
          >
            <span className="blob-b grid size-[74px] shrink-0 place-items-center bg-sun text-[1.65rem] font-black text-plum">
              {kindergarten.ageFrom}–{kindergarten.ageTo}
            </span>
            <p className="max-w-[16rem] text-[1.08rem] font-extrabold leading-snug text-plum">{g.accept}</p>
            <Sparkle className="absolute -right-2 -top-2 size-5" color="#FFAA91" />
          </div>

          <p className="reveal mx-auto mt-5 max-w-md leading-relaxed text-plum-soft lg:mx-0" style={{ "--d": "180ms" } as React.CSSProperties}>
            {g.text}
          </p>

          {groups.length > 0 && (
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {groups.map((group, i) => (
                <li key={i} className="reveal shape-pebble bg-white px-4 py-3 text-left">
                  <span className="block font-extrabold text-plum">{group.name[lang]}</span>
                  <span className="text-sm text-plum-soft">{group.age[lang]}</span>
                  {group.note && <span className="mt-1 block text-sm text-plum-soft">{group.note[lang]}</span>}
                </li>
              ))}
            </ul>
          )}

          <a
            href={whatsappLink(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal btn btn-wa mt-6"
            style={{ "--d": "220ms" } as React.CSSProperties}
          >
            <WhatsAppIcon />
            {g.cta}
          </a>
        </div>

        {/* Растущие кубики */}
        <div className="reveal relative mx-auto w-full max-w-[460px]" style={{ "--d": "140ms" } as React.CSSProperties}>
          <Star className="absolute left-[6%] top-[6%] size-7" />
          <Sparkle className="absolute left-[30%] top-0 size-4" />
          <div className="relative flex aspect-[5/4] items-end gap-2.5 border-b-[6px] border-dashed border-lavender/50 px-1 sm:gap-4">
            {ages.map((age, i) => {
              const b = BLOCKS[i % BLOCKS.length];
              return (
                <div key={age} className={`relative flex flex-1 flex-col justify-end ${b.h}`}>
                  {i === ages.length - 1 && (
                    <span aria-hidden className="pointer-events-none absolute bottom-full left-1/2 mb-1 -translate-x-1/2">
                      <Mascot kind="girl" className="anim-bob h-14 sm:h-[72px]" />
                    </span>
                  )}
                  <div
                    className={`group lift flex h-full flex-col items-center justify-center ${b.bg} ${b.shape}`}
                    style={{ boxShadow: `inset 0 -8px 0 ${b.shadow}` }}
                  >
                    <span className="wiggle text-[clamp(2rem,1.4rem+3vw,3.4rem)] font-black leading-none text-plum">{age}</span>
                    <span className="mt-1 px-1 text-center text-[0.78rem] font-extrabold leading-tight text-plum/80 sm:text-sm">
                      {g.ages[i]}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Фотографии групп: рамка 4:3 совпадает с пропорциями снимков — ничего не обрезается */}
      {groupPhotos.length > 0 && (
        <div className="container-x mt-12 lg:mt-14">
          <ul aria-label={g.photosLabel} className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {groupPhotos.map((photo, i) => (
              <li key={photo.src} className="reveal" style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
                <figure
                  className={`lift relative aspect-[4/3] overflow-hidden ring-4 ring-white shadow-[0_18px_36px_-24px_rgb(51_34_95/0.6)] sm:ring-[5px] ${PHOTO_FRAMES[i % PHOTO_FRAMES.length]} ${PHOTO_BG[i % PHOTO_BG.length]}`}
                >
                  <Image
                    src={asset(photo.src)}
                    alt={`${g.photoAlt} — ${i + 1}`}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    sizes="(min-width: 1024px) 280px, 50vw"
                    className="h-full w-full object-cover"
                  />
                </figure>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
