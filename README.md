# Айда — Landing Page

Одностраничный адаптивный лендинг для экстрим-парка «Айда», реализованный на Next.js + Tailwind CSS.

## Что реализовано

- Header с логотипом из `assets/logo.jpg` (копия в `public/logo.jpg` для использования на странице).
- Hero / About Us / Benefits / Footer в tone of voice из `assets/vibe_text.txt`.
- Дизайн-система на токенах из `assets/palette.json`:
  - CSS variables в `app/globals.css`
  - расширение Tailwind-темы в `tailwind.config.ts`
- Mobile-first адаптивность и базовая доступность (семантика, `alt`, `focus-visible`).

## Установка зависимостей

```bash
npm install
```

## Локальный запуск

```bash
npm run dev
```

После запуска открыть: [http://localhost:3000](http://localhost:3000)

## Production сборка

```bash
npm run build
npm run start
```

## Линтинг

```bash
npm run lint
```

## Деплой через Docker + Nginx

### 1) Собрать и запустить контейнеры

```bash
docker compose up --build -d
```

Сайт будет доступен по адресу: [http://localhost](http://localhost)

### 2) Проверить логи

```bash
docker compose logs -f app
docker compose logs -f nginx
```

### 3) Остановить

```bash
docker compose down
```

### Что внутри

- `Dockerfile` — multi-stage build Next.js (режим `standalone`).
- `docker-compose.yml` — два сервиса: `app` (Next.js) и `nginx` (reverse proxy).
- `nginx/nginx.conf` — проксирование входящего трафика на `app:3000`.

## Файловая структура

```text
.
├── .dockerignore
├── app
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── assets
│   ├── logo.jpg
│   ├── palette.json
│   └── vibe_text.txt
├── components
│   ├── layout
│   │   ├── Footer.tsx
│   │   └── Header.tsx
│   ├── sections
│   │   ├── AboutSection.tsx
│   │   ├── BenefitsSection.tsx
│   │   └── HeroSection.tsx
│   └── ui
│       └── SectionContainer.tsx
├── docker-compose.yml
├── Dockerfile
├── public
│   └── logo.jpg
├── nginx
│   └── nginx.conf
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```
