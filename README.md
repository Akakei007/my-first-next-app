# Практическая работа: Введение в Next.js

## Запуск

Требуется Node.js 18.17 или новее.

```bash
npm install
npm run dev
```

Откройте http://localhost:3000.

## Реализованные маршруты

- `/` — главная страница со ссылками на остальные разделы.
- `/about` — Server Component, который получает данные через async-функцию.
- `/about` — интерактивный Client Component со счётчиком (`useState`).
- `/blog/nextjs-vvedenie` — динамическая статья.
- `/blog/react-osnovy` — динамическая статья.
- `/api/hello` — GET API-маршрут, возвращающий JSON.

## Проверка

1. Откройте `/about` и нажмите на кнопку счётчика.
2. Откройте обе ссылки на статьи с главной страницы.
3. Откройте `/api/hello` и проверьте JSON:
   `{"message":"Hello from Next.js!"}`.
4. Для проверки production-сборки выполните `npm run build`.

## Структура

- `app/layout.tsx` — общий HTML-каркас.
- `app/page.tsx` — главная страница.
- `app/about/page.tsx` — серверная страница.
- `app/about/Counter.tsx` — клиентский счётчик.
- `app/blog/[slug]/page.tsx` — динамический маршрут и `generateStaticParams`.
- `app/api/hello/route.ts` — API-маршрут.
