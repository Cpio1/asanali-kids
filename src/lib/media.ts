import media from "@/generated/media.json";

/** Фото, найденные скриптом scripts/media-manifest.mjs в public/images. */
export type Photo = { src: string; width: number; height: number };

export const heroPhoto = media.hero as Photo | null;
export const aboutPhotos = media.about as Photo[];
export const galleryPhotos = media.gallery as Photo[];
