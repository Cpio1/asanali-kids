import media from "@/generated/media.json";

/** Фото, найденные скриптом scripts/media-manifest.mjs в public/images. */
export type Photo = { src: string; width: number; height: number };
export type ActivityKey = "dance" | "music" | "sport";

export const heroPhoto = media.hero as Photo | null;
export const aboutPhotos = media.about as Photo[];
export const groupPhotos = media.groups as Photo[];
export const activityPhotos = media.activities as Record<ActivityKey, Photo | null>;
export const galleryPhotos = media.gallery as Photo[];
