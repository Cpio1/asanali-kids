"use client";

import { ExternalLink, FileText, FolderOpen, HardDrive, Link2, Phone } from "lucide-react";
import { useLang } from "@/i18n";
import { asset, documents, phones, type DocumentType } from "@/config/site";
import { Sparkle } from "../DecorativeShapes";

const TYPE_ICONS: Record<DocumentType, typeof FileText> = {
  pdf: FileText,
  drive: HardDrive,
  cloud: HardDrive,
  link: Link2,
};

/** Документы берутся из src/config/site.ts. Без ссылок кнопки не показываются. */
export function Documents() {
  const { t, lang } = useLang();
  const d = t.documents;
  const { folderUrl, items } = documents;
  const hasDocs = Boolean(folderUrl) || items.length > 0;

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
                <p className="mt-1.5 text-plum-soft">{hasDocs ? d.text : d.emptyText}</p>
              </div>

              {folderUrl ? (
                <a href={folderUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary justify-self-center">
                  {d.view}
                  <ExternalLink className="size-[18px]" aria-hidden />
                  <span className="sr-only">({t.common.opensNewTab})</span>
                </a>
              ) : (
                !hasDocs && (
                  <a href={`tel:${phones[0].tel}`} className="btn btn-ghost justify-self-center whitespace-nowrap">
                    <Phone className="size-[18px]" aria-hidden />
                    {phones[0].display}
                  </a>
                )
              )}
            </div>

            {items.length > 0 && (
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {items.map((doc, i) => {
                  const Icon = TYPE_ICONS[doc.type];
                  return (
                    <li key={i}>
                      <a
                        href={asset(doc.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="lift flex min-h-14 items-center gap-3 rounded-[20px_10px_20px_10px] bg-white px-4 py-3"
                      >
                        <Icon className="size-5 shrink-0 text-lavender-deep" aria-hidden />
                        <span className="flex-1 font-bold text-plum">{doc.title[lang]}</span>
                        <span className="text-xs font-bold text-plum-soft">{d.types[doc.type]}</span>
                        <span className="sr-only">({t.common.opensNewTab})</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
