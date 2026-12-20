// Сканирует папки с фотографиями и записывает их список (с реальными размерами)
// в src/generated/media.json. Запускается автоматически перед `npm run dev` и `npm run build`.
//
//   public/images/hero     — фото для главного экрана (берётся первое по имени)
//   public/images/about       — фото для раздела «О нас» (до трёх штук, порядок по имени)
//   public/images/groups      — фото групп (до четырёх штук, порядок по имени)
//   public/images/activities  — фото кружков: dance.*, music.*, sport.* (имя = направление)
//   public/images/gallery     — фотографии галереи (сортируются по имени: 01.jpg, 02.jpg, …)
import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const IMAGE = /\.(jpe?g|png|webp|avif)$/i;

/** Размеры JPEG / PNG / WebP без сторонних зависимостей. */
function imageSize(buf) {
  if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    const chunk = buf.toString("ascii", 12, 16);
    if (chunk === "VP8X") return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
    if (chunk === "VP8 ") return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    if (chunk === "VP8L") {
      const b = buf.readUInt32LE(21);
      return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 };
    }
  }
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let offset = 2;
    let rotated = false;
    while (offset + 9 < buf.length) {
      if (buf[offset] !== 0xff) {
        offset++;
        continue;
      }
      const marker = buf[offset + 1];
      const len = buf.readUInt16BE(offset + 2);
      if (marker === 0xe1 && buf.toString("ascii", offset + 4, offset + 8) === "Exif") {
        rotated = exifRotated(buf, offset + 10);
      }
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        const height = buf.readUInt16BE(offset + 5);
        const width = buf.readUInt16BE(offset + 7);
        return rotated ? { width: height, height: width } : { width, height };
      }
      offset += 2 + len;
    }
  }
  return null;
}

function exifRotated(buf, tiff) {
  try {
    const le = buf.toString("ascii", tiff, tiff + 2) === "II";
    const u16 = (o) => (le ? buf.readUInt16LE(o) : buf.readUInt16BE(o));
    const u32 = (o) => (le ? buf.readUInt32LE(o) : buf.readUInt32BE(o));
    const ifd = tiff + u32(tiff + 4);
    const count = u16(ifd);
    for (let i = 0; i < count; i++) {
      const entry = ifd + 2 + i * 12;
      if (u16(entry) === 0x0112) return u16(entry + 8) >= 5;
    }
  } catch {
    /* повреждённый EXIF — считаем, что поворота нет */
  }
  return false;
}

async function list(dir) {
  const abs = path.join(root, "public", "images", dir);
  let files = [];
  try {
    files = await readdir(abs);
  } catch {
    return [];
  }
  const items = [];
  for (const name of files.filter((f) => IMAGE.test(f) && !f.startsWith("."))) {
    const size = imageSize(await readFile(path.join(abs, name))) ?? { width: 1600, height: 1200 };
    items.push({ src: `/images/${dir}/${encodeURIComponent(name)}`, ...size });
  }
  return items.sort((a, b) => a.src.localeCompare(b.src, undefined, { numeric: true, sensitivity: "base" }));
}

const hero = (await list("hero"))[0] ?? null;
const about = (await list("about")).slice(0, 3);
const groups = (await list("groups")).slice(0, 4);
const gallery = await list("gallery");

/** Кружки: файл dance.jpg → карточка «Хореография» и т. д. */
const ACTIVITY_KEYS = ["dance", "music", "sport"];
const activityPhotos = await list("activities");
const activities = Object.fromEntries(
  ACTIVITY_KEYS.map((key) => [
    key,
    activityPhotos.find((p) => decodeURIComponent(p.src).split("/").pop().replace(/\.[^.]+$/, "") === key) ?? null,
  ]),
);

await mkdir(path.join(root, "src", "generated"), { recursive: true });
await writeFile(
  path.join(root, "src", "generated", "media.json"),
  JSON.stringify({ hero, about, groups, activities, gallery }, null, 2) + "\n",
);

const activityCount = Object.values(activities).filter(Boolean).length;
console.log(
  `[media] hero: ${hero ? 1 : 0}, about: ${about.length}, groups: ${groups.length}, activities: ${activityCount}, gallery: ${gallery.length}`,
);
