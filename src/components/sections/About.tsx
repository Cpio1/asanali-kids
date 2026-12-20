"use client";

import Image from "next/image";
import { Activity, HeartHandshake, ImageIcon, Palette, Smile, Sprout, Sparkles } from "lucide-react";
import { useLang } from "@/i18n";
import { asset } from "@/config/site";
import { aboutPhotos, type Photo } from "@/lib/media";
import { Cloud, Sparkle, Star } from "../DecorativeShapes";

const DIRECTION_ICONS = [Sprout, HeartHandshake, Palette, Activity, Sparkles, Smile];
const DIRECTION_TONES = [
  { bg: "bg-lavender-soft", icon: "text-lavender-deep", shape: "shape-pebble" },
  { bg: "bg-peach-soft", icon: "text-peach-deep", shape: "shape-leaf" },
  { bg: "bg-sun-soft", icon: "text-[#9a6a00]", shape: "shape-leaf-r" },
  { bg: "bg-sun-soft", icon: "text-[#9a6a00]", shape: "shape-leaf" },
  { bg: "bg-lavender-soft", icon: "text-lavender-deep", shape: "shape-leaf-r" },
  { bg: "bg-peach-soft", icon: "text-peach-deep", shape: "shape-pebble" },
];

/** Три разные рамки коллажа: капля, арка, круг. */
const FRAMES = [
  "blob-a left-0 top-[6%] h-[84%] w-[58%]",
  "shape-arch right-0 top-0 h-[52%] w-[38%]",
  "rounded-full bottom-0 right-[5%] h-[41%] w-[34%]",
];
const FRAME_BG = ["bg-lavender-soft", "bg-peach-soft", "bg-sun-soft"];
/** Точка фокуса кадра: дети на групповых фото обычно в нижней части снимка. */
const FRAME_FOCUS = ["object-[50%_70%]", "object-[50%_60%]", "object-[50%_62%]"];

function Frame({ photo, index, alt, soon }: { photo?: Photo; index: number; alt: string; soon: string }) {
  return (
    <figure
      className={`reveal absolute overflow-hidden ring-[5px] ring-white shadow-[0_18px_40px_-24px_rgb(51_34_95/0.55)] ${FRAMES[index]} ${FRAME_BG[index]}`}
      style={{ "--d": `${index * 90}ms` } as React.CSSProperties}
    >
      {photo ? (
        <Image
          src={asset(photo.src)}
          alt={`${alt} — ${index + 1}`}
          width={photo.width}
          height={photo.height}
          loading="lazy"
          sizes="(min-width: 1024px) 320px, 50vw"
          className={`h-full w-full object-cover ${FRAME_FOCUS[index]}`}
        />
      ) : (
        <div className="tile-pattern grid h-full w-full place-items-center">
          <span className="flex flex-col items-center gap-1.5 px-2 text-center text-xs font-bold text-plum-soft">
            <ImageIcon className="size-6 text-lavender-deep" aria-hidden />
            {index === 0 && soon}
          </span>
        </div>
      )}
    </figure>
  );
}

export function About() {
  const { t } = useLang();
  const a = t.about;

  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate overflow-hidden bg-white py-14 lg:py-12">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob-c absolute -right-28 top-10 size-72 bg-peach-soft/70" />
        <Sparkle className="absolute left-[46%] top-10 hidden size-5 lg:block" />
      </div>

      <div className="container-x grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        {/* Коллаж фотографий */}
        <div className="relative order-last mx-auto w-full max-w-[360px] sm:max-w-[420px] lg:order-none lg:max-w-[440px]">
          <Cloud className="anim-drift absolute -top-6 right-2 z-10 w-20 drop-shadow-[0_6px_10px_rgb(170_144_237/0.35)]" />
          <Star className="absolute -bottom-3 left-[52%] z-10 size-7" color="#FFAA91" />
          <div className="relative aspect-[6/5] w-full">
            {[0, 1, 2].map((i) => (
              <Frame key={i} index={i} photo={aboutPhotos[i]} alt={a.photoAlt} soon={a.photoSoon} />
            ))}
          </div>
        </div>

        {/* Текст */}
        <div>
          <p className="reveal eyebrow">
            <Star className="size-4" /> {a.eyebrow}
          </p>
          <h2 id="about-title" className="reveal section-title mt-2 max-w-xl" style={{ "--d": "60ms" } as React.CSSProperties}>
            {a.title}
          </h2>
          <p className="reveal mt-3 max-w-xl text-[1.05rem] font-semibold leading-relaxed text-plum" style={{ "--d": "120ms" } as React.CSSProperties}>
            {a.lead}
          </p>
          <p className="reveal mt-2 max-w-xl leading-relaxed text-plum-soft" style={{ "--d": "160ms" } as React.CSSProperties}>
            {a.text}
          </p>

          <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {a.directions.map((d, i) => {
              const Icon = DIRECTION_ICONS[i];
              const tone = DIRECTION_TONES[i];
              return (
                <li
                  key={i}
                  className={`reveal lift flex flex-col gap-1.5 p-3.5 ${tone.bg} ${tone.shape}`}
                  style={{ "--d": `${200 + i * 50}ms` } as React.CSSProperties}
                >
                  <span className={`wiggle grid size-9 place-items-center rounded-full bg-white ${tone.icon}`}>
                    <Icon className="size-[18px]" strokeWidth={2.4} aria-hidden />
                  </span>
                  <span className="text-[0.98rem] font-extrabold leading-tight text-plum">{d.title}</span>
                  <span className="text-[0.84rem] leading-snug text-plum-soft">{d.text}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
