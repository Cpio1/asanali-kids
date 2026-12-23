"use client";

import { useId, useState } from "react";
import {
  AlarmClock,
  Backpack,
  ChevronDown,
  CloudRain,
  Cookie,
  DoorOpen,
  Gem,
  Hand,
  HeartHandshake,
  HeartPulse,
  House,
  Info,
  ListChecks,
  MessagesSquare,
  Moon,
  Pill,
  Puzzle,
  Scissors,
  Shirt,
  Sprout,
  Sunrise,
  TabletSmartphone,
} from "lucide-react";
import { useLang } from "@/i18n";
import { Cloud, FlowerArt, Heart, HouseArt, Sparkle, Star } from "../DecorativeShapes";
import { Mascot } from "../ui/Mascot";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/* Формы заданы с «!», чтобы общий стиль :focus-visible не менял их скругление */
const TABS = [
  { Icon: Sprout, on: "bg-lavender", icon: "bg-lavender-soft text-lavender-deep", shape: "rounded-[40px_18px_36px_22px]!", span: "min-[360px]:col-span-2 lg:col-span-1" },
  { Icon: House, on: "bg-peach", icon: "bg-peach-soft text-[#b9492c]", shape: "rounded-[20px_38px_18px_40px]!", span: "" },
  { Icon: ListChecks, on: "bg-sun", icon: "bg-sun-soft text-[#8a5f00]", shape: "rounded-[36px_20px_42px_18px]!", span: "" },
];

const VARIANTS = [
  { stage: "bloom", bg: "bg-lavender-soft", dot: "bg-lavender", shape: "rounded-[50%_50%_24px_30px/40%_40%_24px_30px]!" },
  { stage: "bud", bg: "bg-peach-soft", dot: "bg-peach", shape: "rounded-[46%_54%_30px_22px/36%_44%_30px_22px]!" },
  { stage: "sprout", bg: "bg-sun-soft", dot: "bg-sun", shape: "rounded-[54%_46%_22px_32px/44%_36%_22px_32px]!" },
] as const;

const TOPIC_ICONS = [Backpack, Sprout, Hand, HeartHandshake, CloudRain, Sunrise];
const HOME_ICONS = [Gem, Puzzle, Scissors, Pill, TabletSmartphone, Cookie];
const RULE_ICONS = [AlarmClock, Moon, Shirt, HeartPulse, MessagesSquare, DoorOpen];

/** Чередование форм и цветов для круглых иконок. */
const BLOBS = [
  "blob-a bg-lavender-soft text-lavender-deep",
  "blob-b bg-sun-soft text-[#8a5f00]",
  "blob-c bg-peach-soft text-[#b9492c]",
  "blob-b bg-peach-soft text-[#b9492c]",
  "blob-c bg-lavender-soft text-lavender-deep",
  "blob-a bg-sun-soft text-[#8a5f00]",
];

/** Доступные вкладки: стрелки, Home и End переключают категорию. */
function useTabs(count: number) {
  const uid = useId();
  const [active, setActive] = useState(0);

  const onKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    const next = {
      ArrowRight: (active + 1) % count,
      ArrowDown: (active + 1) % count,
      ArrowLeft: (active - 1 + count) % count,
      ArrowUp: (active - 1 + count) % count,
      Home: 0,
      End: count - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    e.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  };

  return {
    active,
    list: { role: "tablist", onKeyDown },
    tab: (i: number) => ({
      type: "button" as const,
      role: "tab",
      id: `${uid}-tab-${i}`,
      "aria-controls": `${uid}-panel-${i}`,
      "aria-selected": active === i,
      tabIndex: active === i ? 0 : -1,
      onClick: () => setActive(i),
    }),
    panel: (i: number) => ({
      role: "tabpanel",
      id: `${uid}-panel-${i}`,
      "aria-labelledby": `${uid}-tab-${i}`,
      hidden: active !== i,
    }),
  };
}

function Note({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-start gap-2 text-[0.92rem] leading-snug text-plum-soft">
      <Info className="mt-px size-[18px] shrink-0 text-lavender-deep" aria-hidden />
      {children}
    </p>
  );
}

const panelTitle = "text-[clamp(1.2rem,1.05rem+0.7vw,1.5rem)] font-black leading-tight text-plum";

/** Три «цветка» адаптации и раскрывающиеся советы. */
function Adaptation() {
  const a = useLang().t.parents.adaptation;
  const tabs = useTabs(a.variants.length);
  const uid = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.08fr] lg:gap-12">
      <div className="panel-in">
        <h3 className={panelTitle}>{a.title}</h3>
        <div {...tabs.list} aria-label={a.variantsLabel} className="mt-4 grid grid-cols-3 items-end gap-2 sm:gap-3">
          {a.variants.map((v, i) => {
            const s = VARIANTS[i];
            const on = tabs.active === i;
            return (
              <button
                key={i}
                {...tabs.tab(i)}
                className={`flex flex-col items-center px-1 pb-3 pt-3 transition-[background-color,box-shadow] duration-200 ${s.shape} ${
                  on ? `${s.bg} shadow-[inset_0_0_0_2.5px_var(--color-lavender-deep)]` : "bg-mist hover:bg-lavender-soft/60"
                }`}
              >
                <FlowerArt
                  stage={s.stage}
                  className={`h-[68px] origin-bottom transition-transform duration-300 ease-[var(--ease-spring)] sm:h-[76px] ${on ? "scale-110" : "scale-90"}`}
                />
                <span className="mt-1.5 text-[0.78rem] font-extrabold min-[360px]:text-[0.86rem] leading-tight text-plum sm:text-[0.95rem]">{v.name}</span>
              </button>
            );
          })}
        </div>

        {a.variants.map((v, i) => (
          <div key={i} {...tabs.panel(i)} className="panel-in mt-4">
            <h4 className="text-[1.08rem] font-black text-plum">{v.title}</h4>
            <p className="mt-1 leading-relaxed text-plum-soft">{v.text}</p>
            <ul aria-label={a.tipsLabel} className="mt-3 grid gap-2">
              {v.tips.map((tip, k) => (
                <li key={k} className="flex gap-3 leading-snug text-plum">
                  <span aria-hidden className={`blob-a mt-1 size-3 shrink-0 ${VARIANTS[i].dot}`} />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="mt-4">
          <Note>{a.note}</Note>
        </div>
      </div>

      <ul className="panel-in self-start" style={delay(60)}>
        {a.topics.map((topic, i) => {
          const Icon = TOPIC_ICONS[i];
          const isOpen = open === i;
          return (
            <li key={i} className={i > 0 ? "border-t-2 border-dashed border-lavender-soft" : ""}>
              <h4>
                <button
                  type="button"
                  id={`${uid}-q-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`${uid}-a-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group flex min-h-14 w-full items-center gap-3 py-2 text-left"
                >
                  <span className={`grid size-10 shrink-0 place-items-center ${BLOBS[i]}`}>
                    <Icon className="size-5" strokeWidth={2.3} aria-hidden />
                  </span>
                  <span className="flex-1 font-extrabold leading-snug text-plum transition-colors duration-200 group-hover:text-lavender-deep">
                    {topic.title}
                  </span>
                  <ChevronDown
                    className={`size-5 shrink-0 text-lavender-deep transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    strokeWidth={2.6}
                    aria-hidden
                  />
                </button>
              </h4>
              <div
                id={`${uid}-a-${i}`}
                role="region"
                aria-labelledby={`${uid}-q-${i}`}
                className={`grid transition-[grid-template-rows,opacity,visibility] duration-[240ms] ease-[var(--ease-soft)] ${
                  isOpen ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="grid gap-1.5 pb-4 pl-[52px] pr-2 leading-relaxed text-plum-soft">
                    {topic.points.map((point, k) => (
                      <p key={k}>{point}</p>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Домик в центре, вокруг него — вещи, которые остаются дома. */
function LeaveHome() {
  const h = useLang().t.parents.home;

  return (
    <div className="grid items-center gap-x-8 gap-y-6 lg:grid-cols-[1fr_300px_1fr] lg:gap-x-10">
      <div className="panel-in flex flex-col items-center text-center lg:col-start-2 lg:row-start-1">
        <h3 className={panelTitle}>{h.title}</h3>
        <HouseArt className="mt-2 w-[150px] sm:w-[180px] lg:mt-4 lg:w-[240px]" />
      </div>
      {[0, 3].map((from) => (
        <ul
          key={from}
          className={`grid gap-5 sm:gap-6 lg:row-start-1 lg:gap-9 ${from ? "lg:col-start-3" : "lg:col-start-1"}`}
        >
          {h.items.slice(from, from + 3).map((item, k) => {
            const i = from + k;
            const Icon = HOME_ICONS[i];
            // Средний ряд отступает от домика — вещи стоят полукругом
            const arc = k === 1 ? (from ? "lg:translate-x-4" : "lg:-translate-x-4") : "";
            return (
              <li key={i} className={arc}>
                <div className={`panel-in flex items-center gap-4 ${from ? "" : "lg:flex-row-reverse lg:text-right"}`} style={delay(40 + i * 30)}>
                  <span className={`grid size-[60px] shrink-0 place-items-center lg:size-[68px] ${BLOBS[i]}`}>
                    <Icon className="size-7" strokeWidth={2.1} aria-hidden />
                  </span>
                  <div>
                    <h4 className="font-black leading-snug text-plum">{item.title}</h4>
                    <p className="mt-0.5 text-[0.96rem] leading-snug text-plum-soft">{item.text}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      ))}
      <div className="flex lg:col-span-3 lg:justify-center">
        <Note>{h.note}</Note>
      </div>
    </div>
  );
}

/** Шесть шагов на волнистой тропинке. */
function DailyRules() {
  const r = useLang().t.parents.rules;

  return (
    <div>
      <h3 className={`panel-in lg:text-center ${panelTitle}`}>{r.title}</h3>
      <ol className="relative mt-5 grid gap-5 lg:mt-6 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-7">
        {/* Тропинка: вертикальная на телефоне, волна под каждым рядом на десктопе */}
        <li aria-hidden role="presentation" className="absolute bottom-10 left-[28px] top-6 border-l-[3px] border-dashed border-lavender/60 lg:hidden" />
        {r.items.map((rule, i) => {
          const Icon = RULE_ICONS[i];
          return (
            <li key={i} className="panel-in relative flex gap-4 lg:block" style={delay(i * 30)}>
              <svg
                aria-hidden
                viewBox="0 0 300 40"
                preserveAspectRatio="none"
                className={`pointer-events-none absolute overflow-visible left-[84px] top-3 hidden h-10 w-[calc(100%-60px)] ${i % 3 === 2 ? "" : "lg:block"}`}
              >
                <path d="M2 20c50-26 98-26 148 0s98 26 148 0" stroke="#AA90ED" strokeOpacity=".65" strokeWidth="3" strokeDasharray="7 9" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
              </svg>
              <span className={`relative grid size-[58px] shrink-0 place-items-center lg:size-16 ${BLOBS[i]}`}>
                <Icon className="size-7" strokeWidth={2.1} aria-hidden />
                <span aria-hidden className="absolute -right-1.5 -top-1.5 grid size-7 place-items-center rounded-full bg-plum text-[0.8rem] font-black text-white">
                  {i + 1}
                </span>
              </span>
              <div className="lg:mt-3">
                <h4 className="font-black leading-snug text-plum lg:text-[1.08rem]">{rule.title}</h4>
                <p className="mt-1 leading-snug text-plum-soft">{rule.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="mt-6 flex lg:justify-center">
        <Note>{r.note}</Note>
      </div>
    </div>
  );
}

const PANELS = [Adaptation, LeaveHome, DailyRules];

export function Parents() {
  const p = useLang().t.parents;
  const tabs = useTabs(PANELS.length);

  return (
    <section
      id="parents"
      // Отступ под шапку уже даёт scroll-padding-top у html
      aria-labelledby="parents-title"
      className="relative isolate scroll-mt-0! overflow-clip bg-[linear-gradient(180deg,#fff6f2_0%,#ffe3da_100%)] pb-16 pt-14 lg:pb-[72px] lg:pt-12"
    >
      {/* Волны на стыке с соседними разделами */}
      <svg aria-hidden viewBox="0 0 1440 48" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 h-8 w-full">
        <path d="M0 0h1440v18c-120 26-240 26-360 8s-240-26-360-6-240 28-360 10S120 4 0 22z" fill="#F8F3FF" />
      </svg>
      <svg aria-hidden viewBox="0 0 1440 48" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-8 w-full">
        <path d="M0 48h1440V22c-160-24-320-24-480-2s-320 24-480 2S160-2 0 20z" fill="#fff" />
      </svg>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob-b absolute -left-28 top-40 size-72 bg-sun-soft/80" />
        <div className="blob-a absolute -right-24 bottom-10 size-72 bg-lavender-soft/70" />
        <Cloud className="anim-drift absolute left-[4%] top-14 hidden w-24 lg:block" />
        <Star className="absolute right-[5%] top-14 size-6" />
      </div>

      <div className="container-x">
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="reveal eyebrow">
            <Heart className="size-4" color="#E8775A" /> {p.eyebrow}
          </p>
          <h2 id="parents-title" className="reveal section-title mt-1" style={delay(60)}>
            {p.title}
          </h2>
          <p className="reveal mt-2 text-plum-soft" style={delay(120)}>
            {p.intro}
          </p>
        </div>

        <div className="reveal relative mt-6" style={delay(140)}>
          <span aria-hidden className="pointer-events-none absolute -top-[78px] right-[7%] hidden lg:block">
            <Mascot kind="girl" className="h-[84px]" />
          </span>

          <div {...tabs.list} aria-label={p.tabsLabel} className="relative grid gap-2.5 min-[360px]:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {TABS.map(({ Icon, on, icon, shape, span }, i) => {
              const selected = tabs.active === i;
              return (
                <button
                  key={i}
                  {...tabs.tab(i)}
                  className={`flex min-h-[60px] items-center gap-2 px-2.5 py-2 text-left transition-[background-color,box-shadow] duration-200 sm:gap-3 sm:px-4 ${shape} ${span} ${
                    selected
                      ? `${on} shadow-[0_12px_22px_-14px_rgb(51_34_95/0.7)]`
                      : "bg-white shadow-[0_8px_18px_-14px_rgb(51_34_95/0.5)] hover:bg-mist"
                  }`}
                >
                  <span
                    className={`blob-c grid size-10 shrink-0 place-items-center transition-transform duration-300 ease-[var(--ease-spring)] ${icon} ${
                      selected ? "-rotate-6 scale-110" : ""
                    }`}
                  >
                    <Icon className="size-[22px]" strokeWidth={2.3} aria-hidden />
                  </span>
                  <span className="min-w-0 text-[0.95rem] font-extrabold leading-tight text-plum sm:text-base">{p.tabs[i]}</span>
                </button>
              );
            })}
            {/* Дуга-указатель скользит к выбранной категории */}
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-[26px] left-0 hidden w-[calc((100%-40px)/3)] justify-center transition-transform duration-[280ms] ease-[var(--ease-soft)] lg:flex"
              style={{ transform: `translateX(calc(${tabs.active} * (100% + 20px)))` }}
            >
              <svg viewBox="0 0 60 18" className="h-[18px] w-[60px]">
                <path d="M0 18c14 0 18-16 30-16s16 16 30 16z" fill="#fff" />
              </svg>
            </span>
          </div>

          <div className="relative mt-4 rounded-[34px_22px_44px_26px] bg-white px-4 py-6 shadow-[0_26px_50px_-34px_rgb(51_34_95/0.6)] sm:px-8 lg:mt-[25px] lg:rounded-[70px_34px_80px_40px] lg:px-12 lg:py-8">
            <Sparkle className="absolute -right-1 -top-2 size-6" color="#FFCE55" />
            {PANELS.map((Panel, i) => (
              <div key={i} {...tabs.panel(i)}>
                <Panel />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
