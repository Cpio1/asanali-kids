/** Разделы, доступные в навигации. id совпадает с id секции на странице. */
export const NAV_SECTIONS = ["about", "groups", "nutrition", "activities", "gallery", "parents", "documents", "contacts"] as const;

export type SectionId = (typeof NAV_SECTIONS)[number];
