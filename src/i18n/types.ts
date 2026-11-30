export type Lang = "kk" | "ru";

export const LANGS: Lang[] = ["kk", "ru"];

/** Язык при первом посещении. Определение по браузеру и геолокации не используется. */
export const DEFAULT_LANG: Lang = "kk";

/** Ключ localStorage, в котором хранится выбранный посетителем язык. */
export const LANG_STORAGE_KEY = "asanali-lang";
