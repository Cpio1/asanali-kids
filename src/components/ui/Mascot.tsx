import Image from "next/image";
import { asset } from "@/config/site";

/** Готовые изображения маскотов (WebP с прозрачным фоном) из public/images/mascots. */
const MASCOTS = {
  boy: { src: "/images/mascots/boy.webp", width: 409, height: 616 },
  girl: { src: "/images/mascots/girl.webp", width: 380, height: 616 },
} as const;

/**
 * Декоративный маскот. Позиционирование задаётся снаружи (wrapper),
 * а анимация — через className самого изображения, чтобы transform
 * анимации не конфликтовал с центрированием.
 */
export function Mascot({ kind, className = "" }: { kind: keyof typeof MASCOTS; className?: string }) {
  const m = MASCOTS[kind];
  return (
    <Image
      src={asset(m.src)}
      alt=""
      aria-hidden
      width={m.width}
      height={m.height}
      draggable={false}
      sizes="96px"
      className={`pointer-events-none block w-auto max-w-none select-none object-contain ${className}`}
    />
  );
}
