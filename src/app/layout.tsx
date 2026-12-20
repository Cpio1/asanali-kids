import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import { kk } from "@/i18n/kk";
import { LangProvider } from "@/i18n";
import { DEFAULT_LANG, LANG_STORAGE_KEY } from "@/i18n/types";
import { SITE_URL } from "@/config/site";
import "./globals.css";

/*
 * Nunito — один шрифт для всего сайта с полной поддержкой казахской кириллицы
 * (Ә Ғ Қ Ң Ө Ұ Ү Һ І находятся в наборе cyrillic-ext), поэтому все буквы одного размера и начертания.
 * next/font скачивает файлы при сборке и раздаёт их с собственного домена — без внешних запросов.
 */
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
});

/*
 * Статический HTML строится на казахском языке (язык по умолчанию).
 * Если посетитель ранее выбрал русский, inline-скрипт до первой отрисовки ставит <html lang="ru">
 * и временно скрывает страницу, пока React не подставит русские тексты, — без «мигания» и ошибок гидратации.
 */
const bootstrap = `(function(){var d=document.documentElement;d.classList.add('js');try{var l=localStorage.getItem('${LANG_STORAGE_KEY}');if((l==='kk'||l==='ru')&&l!=='${DEFAULT_LANG}'){d.lang=l;d.classList.add('lang-pending');setTimeout(function(){d.classList.remove('lang-pending')},1500);}}catch(e){}})()`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: kk.meta.title,
  description: kk.meta.description,
  applicationName: "Асанали",
  keywords: [
    "Асанали",
    "Асанали балабақшасы",
    "бөбекжай балабақшасы Тескенсу",
    "балабақша Еңбекшіқазақ ауданы",
    "детский сад Асанали",
    "ясли-сад Тескенсу",
    "детский сад Енбекшиказахский район",
  ],
  formatDetection: { telephone: false, address: false, email: false },
  // Абсолютные адреса: SITE_URL уже содержит подпуть (например, /asanali-kids на GitHub Pages),
  // а относительный "/..." от metadataBase отбросил бы его.
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    title: kk.meta.title,
    description: kk.meta.description,
    siteName: "«Асанали» бөбекжай балабақшасы",
    locale: "kk_KZ",
    alternateLocale: ["ru_RU"],
    type: "website",
    url: `${SITE_URL}/`,
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: kk.meta.title, type: "image/png" }],
  },
  twitter: { card: "summary_large_image", title: kk.meta.title, description: kk.meta.description, images: [`${SITE_URL}/og-image.png`] },
  robots: { index: true, follow: true },
  // Сайт сам переведён на два языка — отключаем автоматический перевод браузера
  other: { google: "notranslate" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "only light",
  themeColor: "#F8F3FF",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang={DEFAULT_LANG}
      translate="no"
      className={`${nunito.variable} notranslate antialiased`}
      style={{ colorScheme: "only light" }}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootstrap }} />
      </head>
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
