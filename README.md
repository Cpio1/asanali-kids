# Сайт ясли-сада «Асанали»

Статический двуязычный (KZ / RU) лендинг на Next.js (App Router) + TypeScript + Tailwind CSS.

## Запуск

```bash
npm install
npm run dev      # разработка: http://localhost:3000
npm run build    # статическая сборка → папка out/
```

Папку `out/` целиком загрузите на любой статический хостинг (в том числе на серверы в Казахстане).
Сервер Node.js не нужен. Проект не привязан к Vercel или GitHub Pages.

Переменные окружения при сборке (необязательно):

- `SITE_URL` — адрес сайта для SEO, по умолчанию `https://asanali.edu.kz`.
- `BASE_PATH` — подпуть, если сайт открывается не из корня домена (по умолчанию пусто).

## GitHub Pages

Сайт: https://cpio1.github.io/asanali-kids/

При каждом push в `main` (или вручную: Actions → Deploy to GitHub Pages → Run workflow)
`.github/workflows/deploy.yml` собирает сайт с `BASE_PATH=/asanali-kids` и публикует папку `out/`.
Один раз включите в репозитории: **Settings → Pages → Source: GitHub Actions**.

Локально собрать вариант для GitHub Pages: `npm run build:pages`.
Для собственного домена / хостинга в Казахстане — обычный `npm run build` (без `BASE_PATH`).

Собственный домен на GitHub Pages: укажите домен в **Settings → Pages → Custom domain** и создайте
переменную репозитория `CUSTOM_DOMAIN` (**Settings → Secrets and variables → Actions → Variables**),
например `asanali.edu.kz`. Workflow тогда соберёт сайт без подпути `/asanali-kids`.

## Где что менять

| Что | Где |
| --- | --- |
| Название, адрес, телефоны, WhatsApp, 2GIS, карта, соцсети, группы, документы | `src/config/site.ts` |
| Все тексты на казахском / русском | `src/i18n/kk.ts`, `src/i18n/ru.ts` |
| Фото главного экрана | `public/images/hero/` (берётся первое по имени) |
| Фото раздела «О нас» (до 3 шт.: большая капля, арка, круг) | `public/images/about/` (порядок по имени) |
| Фото раздела «Группы» (до 4 шт., лучше 4:3) | `public/images/groups/` |
| Фото кружков | `public/images/activities/` — `dance.jpg`, `music.jpg`, `sport.jpg` |
| Фото галереи | `public/images/gallery/` (порядок по имени: `01.jpg`, `02.jpg`, …) |
| PDF-документы | `public/documents/`, затем ссылка в `documents.items` в `src/config/site.ts` |
| Картинка для соцсетей | `public/og-image.png` (1200×630) |

Список фото составляется автоматически (`scripts/media-manifest.mjs`) перед `dev` и `build`:
достаточно скопировать файлы в папку и пересобрать сайт. Перед загрузкой уменьшите фото
до ~1600 px по длинной стороне (JPEG/WebP): на статическом хостинге нет сервера, который сжимает изображения.

Пока данных нет, сайт показывает аккуратные заглушки и не выводит пустые кнопки:
галерея — нейтральные плитки, документы — номер телефона вместо кнопки, карта — иллюстрация и кнопка 2GIS.
Чтобы встроить карту, укажите `map.embedUrl`; точную карточку 2GIS — в `map.twoGisUrl`.

## Язык

- При первом посещении — казахский. Язык меняется только переключателем KZ / RU.
- Выбор сохраняется в `localStorage` (`asanali-lang`). Браузер и геолокация не учитываются.
- HTML собирается на казахском; сохранённый русский применяется до отрисовки без ошибок гидратации.

## Тема

Только светлое оформление: `color-scheme: only light`, без `dark:`-классов.
