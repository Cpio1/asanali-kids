/**
 * ЕДИНЫЙ КОНФИГУРАЦИОННЫЙ ФАЙЛ САЙТА «АСАНАЛИ».
 *
 * Здесь собраны все данные детского сада: название, адрес, телефоны,
 * группы, документы, карта и социальные сети. Чтобы изменить информацию
 * на сайте, достаточно отредактировать этот файл — компоненты трогать не нужно.
 *
 * Фотографии добавляются простым копированием файлов в папки:
 *   public/images/hero     — фото главного экрана
 *   public/images/about       — фото раздела «О нас» (до 3 шт., порядок по имени)
 *   public/images/groups      — фото раздела «Группы» (до 4 шт.)
 *   public/images/activities  — фото кружков: dance.jpg, music.jpg, sport.jpg
 *   public/images/gallery     — фото галереи
 */

import type { Lang } from "@/i18n/types";

type Localized = Record<Lang, string>;

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://asanali-kids.edu.kz";
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Добавляет basePath к локальным путям из public/. */
export const asset = (src: string) => (src.startsWith("/") ? `${BASE_PATH}${src}` : src);

export const kindergarten = {
  name: {
    kk: "ЖШС «Асанали» бөбекжай балабақшасы",
    ru: "ТОО «Асанали» ясли-сад",
  } satisfies Localized,
  shortName: "Асанали",
  address: {
    kk: "Алматы облысы, Еңбекшіқазақ ауданы, Тескенсу ауылы, Байтурсынова №26",
    ru: "Алматинская область, Енбекшиказахский район, село Тескенсу, ул. Байтурсынова, №26",
  } satisfies Localized,
  /** Адрес для поиска в 2GIS. */
  addressQuery: "Тескенсу, Байтурсынова 26",
  ageFrom: 2,
  ageTo: 5,
  mealsPerDay: 5,
} as const;

export type Phone = { display: string; tel: string; whatsapp: string };

export const phones: Phone[] = [
  { display: "+7 702 311 34 04", tel: "+77023113404", whatsapp: "77023113404" },
  { display: "+7 707 978 61 55", tel: "+77079786155", whatsapp: "77079786155" },
];

/** Номер, на который ведут основные кнопки WhatsApp. */
export const primaryWhatsApp = phones[0].whatsapp;

export const whatsappMessage: Localized = {
  kk: "Сәлеметсіз бе! Асанали балабақшасы туралы ақпарат алғым келеді.",
  ru: "Здравствуйте! Хотелось бы узнать подробнее о детском саде Асанали.",
};

export const transportMessage: Localized = {
  kk: "Сәлеметсіз бе! Асанали балабақшасының тасымалдау көлігі туралы ақпарат алғым келеді.",
  ru: "Здравствуйте! Хотелось бы узнать подробнее о развозке детей в детском саду Асанали.",
};

export const whatsappLink = (lang: Lang, number = primaryWhatsApp, message = whatsappMessage) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message[lang])}`;

/**
 * КАРТА.
 * twoGisUrl — ссылка «Открыть в 2GIS». Когда появится точная карточка организации,
 *             замените на неё (например, https://2gis.kz/almaty/firm/...).
 * embedUrl  — ссылка для встраивания карты (iframe). Пока не указана — карта не показывается.
 *             Пример: "https://widgets.2gis.com/widget?type=firmsonmap&options=..."
 *             или ссылка «Поделиться → Встроить карту» из Яндекс/Google Карт.
 */
export const map: { twoGisUrl: string; embedUrl: string | null } = {
  twoGisUrl: `https://2gis.kz/search/${encodeURIComponent(kindergarten.addressQuery)}`,
  embedUrl: null,
};

/**
 * СОЦИАЛЬНЫЕ СЕТИ. Пока не предоставлены — на сайте не отображаются.
 * Чтобы добавить, укажите ссылку, например: instagram: "https://instagram.com/..."
 */
export const social: { instagram: string | null } = {
  instagram: null,
};

/**
 * ГРУППЫ. Точный список групп пока не предоставлен, поэтому массив пуст и
 * на сайте показывается только возрастной диапазон 2–5 лет.
 * Пример добавления:
 *   { name: { kk: "Балапан", ru: "Балапан" }, age: { kk: "2–3 жас", ru: "2–3 года" } },
 */
export type Group = { name: Localized; age: Localized; note?: Localized };
export const groups: Group[] = [];

/**
 * ДОКУМЕНТЫ. Ссылки на Google Drive, Cloud Mail.ru, PDF и другие файлы.
 *
 * folderUrl — общая папка со всеми документами (кнопка «Посмотреть документы»).
 * items     — отдельные документы. PDF можно положить в public/documents и
 *             указать url: "/documents/имя-файла.pdf".
 * Пока ссылки не предоставлены — кнопки не показываются.
 *
 * Пример:
 *   folderUrl: "https://drive.google.com/drive/folders/...",
 *   items: [
 *     { title: { kk: "Жарғы", ru: "Устав" }, url: "https://cloud.mail.ru/public/...", type: "cloud" },
 *     { title: { kk: "Лицензия", ru: "Лицензия" }, url: "/documents/license.pdf", type: "pdf" },
 *   ],
 */
export type DocumentType = "pdf" | "drive" | "cloud" | "link";
export type DocumentItem = { title: Localized; url: string; type: DocumentType };
export const documents: { folderUrl: string | null; items: DocumentItem[] } = {
  folderUrl: null,
  items: [],
};

/** Сколько фото галереи показывать до нажатия «Смотреть все». */
export const GALLERY_PREVIEW_COUNT = 8;
