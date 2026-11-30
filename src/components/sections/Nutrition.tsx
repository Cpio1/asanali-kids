"use client";

import { UtensilsCrossed } from "lucide-react";
import { useLang } from "@/i18n";
import { kindergarten } from "@/config/site";
import { AppleArt, CarrotArt, CupArt, ForkArt, Heart, PearArt, Sparkle, SpoonArt, Star } from "../DecorativeShapes";

/** Пять «пузырьков» вокруг тарелки — по одному на каждый приём пищи (без выдуманного меню). */
const ORBIT = [
  { angle: -90, Art: AppleArt, bg: "bg-peach-soft" },
  { angle: -18, Art: CupArt, bg: "bg-lavender-soft" },
  { angle: 54, Art: PearArt, bg: "bg-sun-soft" },
  { angle: 126, Art: CarrotArt, bg: "bg-peach-soft" },
  { angle: 198, Art: AppleArt, bg: "bg-lavender-soft" },
];

export function Nutrition() {
  const { t } = useLang();
  const n = t.nutrition;

  return (
    <section
      id="nutrition"
      aria-labelledby="nutrition-title"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#fff8e6_0%,#fff1c9_100%)] py-14 lg:py-16"
    >
      {/* Волнистый верхний край */}
      <svg aria-hidden viewBox="0 0 1440 48" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 h-8 w-full">
        <path d="M0 0h1440v20c-120 22-240 22-360 4S840 2 720 18 480 42 360 26 120 0 0 18z" fill="#F8F3FF" />
      </svg>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob-b absolute -right-16 top-12 size-60 bg-peach/25" />
        <Sparkle className="absolute left-[8%] top-16 size-5" color="#FFAA91" />
        <Star className="absolute bottom-10 right-[8%] size-6" />
      </div>

      <div className="container-x grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
        {/* Тарелка с пятью приёмами пищи */}
        <div className="reveal relative mx-auto aspect-square w-full max-w-[320px] order-last sm:max-w-[380px] lg:order-none">
          <ol aria-label={n.mealsLabel} className="absolute inset-0">
            {ORBIT.map(({ angle, Art, bg }, i) => {
              const rad = (angle * Math.PI) / 180;
              const x = Math.round((50 + 41 * Math.cos(rad)) * 100) / 100;
              const y = Math.round((50 + 41 * Math.sin(rad)) * 100) / 100;
              return (
                <li
                  key={i}
                  className="absolute size-[22%] -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${x}%`, top: `${y}%` }}
                >
                  <span
                    className={`anim-bob grid h-full w-full place-items-center rounded-full ${bg} shadow-[0_10px_20px_-12px_rgb(51_34_95/0.6)] ring-4 ring-white`}
                    style={{ animationDelay: `${-i * 1.1}s` }}
                  >
                    <Art className="size-[58%]" />
                  </span>
                  <span className="absolute -right-1 -top-1 grid size-7 place-items-center rounded-full bg-plum text-[0.8rem] font-black text-white">
                    {i + 1}
                    <span className="sr-only"> — {n.meal}</span>
                  </span>
                </li>
              );
            })}
          </ol>

          {/* Тарелка */}
          <div className="absolute left-1/2 top-1/2 grid size-[50%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-[0_20px_40px_-20px_rgb(51_34_95/0.55)]">
            <div className="grid size-[80%] place-items-center rounded-full bg-sun-soft border-[3px] border-dashed border-sun">
              <div className="text-center leading-none">
                <span className="block text-[clamp(3rem,2rem+4vw,4.6rem)] font-black text-plum">{kindergarten.mealsPerDay}</span>
                <span className="mt-0.5 block px-2 text-[0.8rem] font-extrabold leading-tight text-plum-soft">{n.plateCaption}</span>
              </div>
            </div>
          </div>
          <ForkArt className="absolute bottom-[2%] left-[1%] h-[24%] -rotate-[18deg]" />
          <SpoonArt className="absolute bottom-[2%] right-[1%] h-[24%] rotate-[18deg]" />
          <Heart className="anim-bob absolute right-[6%] top-[4%] size-6" color="#AA90ED" />
        </div>

        {/* Текст */}
        <div className="text-center lg:text-left">
          <p className="reveal eyebrow">
            <UtensilsCrossed className="size-4" aria-hidden /> {n.eyebrow}
          </p>
          <h2 id="nutrition-title" className="reveal section-title mt-2" style={{ "--d": "60ms" } as React.CSSProperties}>
            {n.title}
          </h2>
          <p
            className="reveal mx-auto mt-4 max-w-md text-[1.05rem] leading-relaxed text-plum-soft lg:mx-0"
            style={{ "--d": "120ms" } as React.CSSProperties}
          >
            {n.text}
          </p>

          {/* Пять точек дня */}
          <div className="reveal mt-6 flex items-center justify-center gap-3 lg:justify-start" style={{ "--d": "180ms" } as React.CSSProperties}>
            <span className="rounded-full bg-plum px-4 py-2 text-sm font-extrabold text-white">{n.perDay}</span>
            <span aria-hidden className="flex items-center gap-1.5">
              {["#AA90ED", "#FFAA91", "#FFCE55", "#AA90ED", "#FFAA91"].map((c, i) => (
                <span key={i} className="anim-bob size-3.5 rounded-full" style={{ background: c, animationDelay: `${-i * 0.4}s` }} />
              ))}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
