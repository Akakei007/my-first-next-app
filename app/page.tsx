import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <h1>Мой первый проект Next.js</h1>
      <p>
        Это учебное приложение демонстрирует файловую маршрутизацию,
        Server Components, Client Components, динамические страницы и API.
      </p>
      <nav>
        <Link href="/about">О проекте</Link>
        <Link href="/blog/nextjs-vvedenie">Введение в Next.js</Link>
        <Link href="/blog/react-osnovy">Основы React</Link>
        <Link href="/api/hello">API /hello</Link>
      </nav>
      <section className="panel">
        <h2>Что реализовано</h2>
        <ul>
          <li>Страница /about с серверным получением данных.</li>
          <li>Клиентский счётчик с useState.</li>
          <li>Динамический маршрут /blog/[slug].</li>
          <li>Статическая генерация страниц через generateStaticParams.</li>
          <li>GET API-маршрут /api/hello.</li>
        </ul>
      </section>
    </main>
  );
}
