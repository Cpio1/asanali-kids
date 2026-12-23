"use client";

import { ExternalLink, FolderOpen } from "lucide-react";
import { useLang } from "@/i18n";
import { documentsUrl } from "@/config/site";
import { Sparkle } from "../DecorativeShapes";

/** Ссылка на папку с документами задаётся в src/config/site.ts. */
export function Documents() {
  const { t } = useLang();
  const d = t.documents;

  return (
    <section id="documents" aria-labelledby="documents-title" className="relative bg-white py-14 lg:py-16">
      <div className="container-x">
        <div className="reveal relative mx-auto max-w-4xl">
          {/* «Вкладка» папки */}
          <div aria-hidden className="absolute -top-5 left-8 h-10 w-36 rounded-t-[22px] bg-sun sm:left-12" />
          <div className="relative overflow-hidden rounded-[18px_36px_36px_36px] bg-sun-soft px-5 py-8 shadow-[0_22px_44px_-30px_rgb(51_34_95/0.6)] sm:px-10">
            <Sparkle className="absolute right-6 top-5 size-5" color="#FFAA91" />
            <div className="grid items-center gap-6 md:grid-cols-[auto_1fr_auto]">
              <span className="blob-c mx-auto grid size-14 md:size-20 place-items-center bg-white text-[#b07c00] md:mx-0">
                <FolderOpen className="size-9" strokeWidth={2.2} aria-hidden />
              </span>
              <div className="text-center md:text-left">
                <p className="eyebrow">{d.eyebrow}</p>
                <h2 id="documents-title" className="mt-1 text-[clamp(1.35rem,1.1rem+1vw,1.8rem)] font-black leading-tight text-plum">
                  {d.title}
                </h2>
                <p className="mt-1.5 text-plum-soft">{d.text}</p>
              </div>

              <a href={documentsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary justify-self-center">
                {d.view}
                <ExternalLink className="size-[18px]" aria-hidden />
                <span className="sr-only">({t.common.opensNewTab})</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
