"use client";

import Image from "next/image";
import { ArrowDown, Baby, Bus, Palette, UtensilsCrossed } from "lucide-react";
import { useLang } from "@/i18n";
import { asset, whatsappLink } from "@/config/site";
import { heroPhoto } from "@/lib/media";
import { scrollToSection } from "@/lib/scroll";
import { Cloud, Heart, PhotoPlaceholderArt, Rainbow, Sparkle, Star, Sun, Waves } from "../DecorativeShapes";
import { Mascot } from "../ui/Mascot";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

const FEATURE_ICONS = [Baby, UtensilsCrossed, Palette, Bus];
const FEATURE_STYLES = [
  "bg-lavender-soft text-lavender-deep shape-pebble",
  "bg-sun-soft text-[#9a6a00] shape-leaf",
  "bg-peach-soft text-peach-deep shape-leaf-r",
  "bg-mist text-lavender-deep shape-pebble",
];

function HeroPhoto({ alt, soon }: { alt: string; soon: string }) {
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-[290px] sm:max-w-[400px] lg:max-w-[480px]">
      {/* Радужная дуга за фото */}
      <Rainbow className="absolute -left-[7%] -top-[9%] w-[44%] -rotate-[18deg]" />
      {/* Цветная подложка со смещением */}
      <div className="blob-b absolute inset-0 translate-x-3 translate-y-3 bg-peach/70" aria-hidden />
      <div className="blob-b relative h-full w-full overflow-hidden bg-mist shadow-[0_24px_50px_-26px_rgb(51_34_95/0.6)] ring-[6px] ring-white">
        {heroPhoto ? (
          <Image
            src={asset(heroPhoto.src)}
            alt={alt}
            width={heroPhoto.width}
            height={heroPhoto.height}
            priority
            sizes="(min-width: 1024px) 500px, (min-width: 640px) 420px, 300px"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="relative h-full w-full">
            <PhotoPlaceholderArt className="h-full w-full" />
            <span className="absolute inset-x-0 bottom-[16%] mx-auto w-fit rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-plum-soft">
              {soon}
            </span>
          </div>
        )}
      </div>
      <Sun className="anim-bob absolute -right-3 -top-4 size-14 sm:-right-6 sm:size-[72px]" />
      <span aria-hidden className="pointer-events-none absolute -bottom-3 -left-2 sm:-left-6">
        <Mascot kind="boy" className="anim-bob delay-2 h-16 sm:h-[84px]" />
      </span>
      <Heart className="anim-bob delay-1 absolute -bottom-2 right-[18%] size-6 sm:size-7" />
    </div>
  );
}

export function Hero() {
  const { t, lang } = useLang();
  const h = t.hero;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-[linear-gradient(170deg,#f8f3ff_0%,#ffffff_55%,#fff7ec_100%)] pt-[var(--header-h)]"
    >
      {/* Декор фона: облака, звёзды, искорки — только по краям */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob-a absolute -left-24 top-24 size-72 bg-lavender-soft/60 blur-2xl" />
        <div className="blob-c absolute -right-20 bottom-24 size-80 bg-sun-soft/80 blur-2xl" />
        <Cloud className="anim-drift absolute bottom-[12%] left-[47%] hidden w-20 opacity-90 lg:block" />
        <Cloud className="anim-drift-r absolute right-[38%] top-[calc(var(--header-h)+40px)] hidden w-24 opacity-80 lg:block" />
        <Star className="absolute left-[45%] top-[calc(var(--header-h)+24px)] hidden size-6 lg:block" />
        <Sparkle className="absolute bottom-[22%] left-[3%] hidden size-5 lg:block" color="#FFAA91" />
        <Sparkle className="absolute right-[6%] top-[calc(var(--header-h)+28px)] size-4" />
      </div>

      <div className="container-x relative grid items-center gap-y-6 pb-16 pt-6 sm:pb-20 lg:min-h-[min(calc(100svh-var(--header-h)),760px)] lg:grid-cols-[1.05fr_1fr] lg:gap-x-10 lg:pb-24 lg:pt-4">
        {/* Текст */}
        <div className="relative z-10 text-center lg:text-left">
          <p className="reveal inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[0.8rem] font-extrabold min-[360px]:text-sm text-lavender-deep shadow-[0_6px_18px_-10px_rgb(125_95_216/0.7)]">
            <Star className="size-4" />
            {h.badge}
          </p>

          <h1
            id="hero-title"
            className="reveal mt-4 text-[clamp(1.9rem,1.25rem+3vw,3.35rem)] font-black leading-[1.08] text-plum"
            style={{ "--d": "80ms" } as React.CSSProperties}
          >
            {h.titleStart}{" "}
            <span className="relative inline-block whitespace-nowrap text-lavender-deep">
              {h.titleAccent}
              <svg aria-hidden viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute -bottom-1.5 left-0 h-3 w-full">
                <path d="M3 9c40-7 80-8 120-4s56 3 74-1" stroke="#FFCE55" strokeWidth="6" strokeLinecap="round" fill="none" />
              </svg>
            </span>
            {h.titleEnd && <> {h.titleEnd}</>}
          </h1>

          <p
            className="reveal mx-auto mt-4 max-w-xl text-[1.02rem] leading-relaxed text-plum-soft sm:text-lg lg:mx-0"
            style={{ "--d": "160ms" } as React.CSSProperties}
          >
            {h.description}
          </p>

          {/* Мобильное фото — между описанием и преимуществами */}
          <div className="reveal mt-8 lg:hidden" style={{ "--d": "200ms" } as React.CSSProperties}>
            <HeroPhoto alt={h.photoAlt} soon={h.photoSoon} />
          </div>

          <ul
            aria-label={h.featuresLabel}
            className="reveal mx-auto mt-8 grid max-w-xl grid-cols-2 gap-2.5 text-left lg:mx-0 lg:mt-6"
            style={{ "--d": "240ms" } as React.CSSProperties}
          >
            {h.features.map((f, i) => {
              const Icon = FEATURE_ICONS[i];
              return (
                <li
                  key={i}
                  className={`lift flex min-h-14 items-center gap-2.5 px-3 py-2.5 sm:px-4 ${FEATURE_STYLES[i]}`}
                >
                  <span className="wiggle grid size-9 shrink-0 place-items-center rounded-full bg-white/80">
                    <Icon className="size-[18px]" strokeWidth={2.4} aria-hidden />
                  </span>
                  <span className="text-[0.88rem] font-extrabold leading-tight text-plum sm:text-[0.95rem]">{f}</span>
                </li>
              );
            })}
          </ul>

          <div
            className="reveal mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start"
            style={{ "--d": "320ms" } as React.CSSProperties}
          >
            <a href={whatsappLink(lang)} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <WhatsAppIcon />
              {h.ctaContact}
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("about");
              }}
              className="btn btn-ghost group"
            >
              {h.ctaMore}
              <ArrowDown className="size-[18px] transition-transform duration-500 ease-[var(--ease-spring)] group-hover:translate-y-1" aria-hidden />
            </a>
          </div>
        </div>

        {/* Десктопное фото */}
        <div className="reveal relative hidden lg:block" style={{ "--d": "180ms" } as React.CSSProperties}>
          <HeroPhoto alt={h.photoAlt} soon={h.photoSoon} />
        </div>
      </div>

      <Waves className="absolute inset-x-0 bottom-0 h-12 sm:h-16 lg:h-20" />
    </section>
  );
}
