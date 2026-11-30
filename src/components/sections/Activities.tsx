"use client";

import { Sparkles } from "lucide-react";
import { useLang } from "@/i18n";
import { DanceIcon, Heart, MusicIcon, Sparkle, SportIcon, Star } from "../DecorativeShapes";

/** У каждого направления — своя форма, цвет и декор. */
const CARDS = [
  {
    Icon: DanceIcon,
    shape: "rounded-[56px_18px_56px_18px]",
    bg: "bg-lavender-soft",
    badge: "blob-a bg-white",
    offset: "lg:translate-y-6",
    decor: (
      <svg aria-hidden viewBox="0 0 120 40" className="pointer-events-none absolute -top-3 right-6 w-24">
        <path d="M4 30c16-24 30 8 46-10s28-14 40-2 18 4 26-8" stroke="#AA90ED" strokeWidth="5" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  {
    Icon: MusicIcon,
    shape: "shape-arch",
    bg: "bg-sun-soft",
    badge: "rounded-full bg-white",
    offset: "",
    decor: (
      <>
        <span aria-hidden className="anim-twinkle pointer-events-none absolute right-8 top-10 text-2xl font-black text-[#e0a500]">
          ♪
        </span>
        <span aria-hidden className="anim-twinkle delay-2 pointer-events-none absolute left-9 top-16 text-xl font-black text-peach-deep">
          ♫
        </span>
      </>
    ),
  },
  {
    Icon: SportIcon,
    shape: "rounded-[18px_56px_18px_56px]",
    bg: "bg-peach-soft",
    badge: "blob-b bg-white",
    offset: "lg:translate-y-6",
    decor: <Star className="absolute -right-2 -top-3 size-8" />,
  },
];

export function Activities() {
  const { t } = useLang();
  const a = t.activities;

  return (
    <section id="activities" aria-labelledby="activities-title" className="relative isolate overflow-hidden bg-white py-14 lg:py-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Sparkle className="absolute left-[6%] top-14 size-5" />
        <Heart className="anim-bob absolute right-[7%] top-16 hidden size-6 sm:block" />
        <div className="blob-c absolute -left-24 bottom-0 size-64 bg-sun-soft/70" />
      </div>

      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <p className="reveal eyebrow">
            <Sparkles className="size-4" aria-hidden /> {a.eyebrow}
          </p>
          <h2 id="activities-title" className="reveal section-title mt-2" style={{ "--d": "60ms" } as React.CSSProperties}>
            {a.title}
          </h2>
          <p className="reveal mt-3 text-plum-soft" style={{ "--d": "120ms" } as React.CSSProperties}>
            {a.intro}
          </p>
        </div>

        <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-7">
          {a.items.map((item, i) => {
            const c = CARDS[i];
            return (
              <li
                key={i}
                className={`reveal ${c.offset} ${i === 2 ? "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-10px)] lg:col-span-1 lg:mx-0 lg:w-auto" : ""}`}
                style={{ "--d": `${120 + i * 110}ms` } as React.CSSProperties}
              >
                <article className={`lift relative h-full px-6 pb-7 ${i === 1 ? "pt-12" : "pt-7"} ${c.shape} ${c.bg}`}>
                  {c.decor}
                  <div className={`wiggle grid size-[76px] place-items-center shadow-[0_12px_24px_-14px_rgb(51_34_95/0.6)] ${c.badge} ${i === 1 ? "mx-auto" : ""}`}>
                    <c.Icon className="size-12" />
                  </div>
                  <h3 className={`mt-4 text-[1.25rem] font-black leading-tight text-plum ${i === 1 ? "text-center" : ""}`}>{item.title}</h3>
                  <p className={`mt-2 leading-relaxed text-plum-soft ${i === 1 ? "text-center" : ""}`}>{item.text}</p>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
