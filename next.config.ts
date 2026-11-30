import type { NextConfig } from "next";

/**
 * Статический сайт: `npm run build` создаёт папку `out/`, которую можно
 * загрузить на любой обычный хостинг (в том числе на серверы в Казахстане).
 *
 * BASE_PATH — подпуть сайта. Для собственного домена (например, asanali.edu.kz)
 *             оставьте пустым (значение по умолчанию).
 * SITE_URL  — полный адрес сайта для SEO (canonical, Open Graph, sitemap).
 */
const normalizeBasePath = (value: string) => {
  const trimmed = value.trim().replace(/\/+$/, "");
  return trimmed && !trimmed.startsWith("/") ? `/${trimmed}` : trimmed;
};

const basePath = normalizeBasePath(process.env.BASE_PATH ?? "");
const siteUrl = (process.env.SITE_URL ?? "https://asanali.edu.kz").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  poweredByHeader: false,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
  images: {
    // На статическом хостинге нет сервера оптимизации — отдаём файлы из public/.
    unoptimized: true,
  },
};

export default nextConfig;
