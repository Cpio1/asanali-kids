"use client";

import { useLang } from "@/i18n";
import { transportMessage, whatsappLink } from "@/config/site";
import { BusArt, Cloud, Sparkle, Sun } from "../DecorativeShapes";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

/** Небольшой блок о развозке: автобус, дорога и облака. */
export function Transportation() {
  const { t, lang } = useLang();
  const tr = t.transport;

  return (
    <section id="transport" aria-labelledby="transport-title" className="bg-white pb-14 lg:pb-16">
      <div className="container-x">
        <div className="reveal relative isolate overflow-hidden rounded-[44px_20px_44px_20px] bg-[linear-gradient(160deg,#e6dcfb_0%,#f8f3ff_70%)] px-5 pb-0 pt-7 sm:px-10 lg:grid lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-8 lg:py-8">
          {/* Небо */}
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <Cloud className="anim-drift absolute left-[52%] top-5 w-20" />
            <Cloud className="anim-drift-r absolute right-[6%] top-12 hidden w-16 sm:block" />
            <Sun className="absolute -right-4 -top-5 size-16" />
            <Sparkle className="absolute bottom-[42%] left-[4%] hidden size-4 lg:block" color="#FFAA91" />
          </div>

          <div className="relative text-center lg:text-left">
            <p className="eyebrow">{tr.eyebrow}</p>
            <h2 id="transport-title" className="mt-1 text-[clamp(1.4rem,1.1rem+1.2vw,1.9rem)] font-black leading-tight text-plum">
              {tr.title}
            </h2>
            <p className="mx-auto mt-2 max-w-md leading-relaxed text-plum-soft lg:mx-0">{tr.text}</p>
            <a
              href={whatsappLink(lang, undefined, transportMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa mt-5"
            >
              <WhatsAppIcon />
              {tr.cta}
            </a>
          </div>

          {/* Дорога с автобусом */}
          <div className="relative mx-auto mt-6 h-[150px] w-full max-w-[460px] lg:mt-0 lg:h-[170px]">
            <div aria-hidden className="absolute inset-x-[-40px] bottom-0 h-[46px] overflow-hidden rounded-t-[24px] bg-plum/85 lg:rounded-[24px]">
              <div className="anim-road absolute left-0 top-[20px] flex w-[calc(100%+96px)] gap-6">
                {Array.from({ length: 16 }).map((_, i) => (
                  <span key={i} className="h-1.5 w-6 shrink-0 rounded-full bg-sun" />
                ))}
              </div>
            </div>
            <BusArt className="absolute bottom-[22px] left-1/2 w-[230px] -translate-x-1/2 lg:w-[260px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
