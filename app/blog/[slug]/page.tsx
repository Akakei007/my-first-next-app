import Link from "next/link";

export function generateStaticParams() {
  return [{ slug: "nextjs-vvedenie" }, { slug: "react-osnovy" }];
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const titles: Record<string, string> = {
    "nextjs-vvedenie": "Введение в Next.js",
    "react-osnovy": "Основы React",
  };

  return (
    <main>
      <h1>{titles[slug] ?? "Статья"}</h1>
      <p>Статья: {slug}</p>
      <p>Эта страница использует динамический сегмент маршрута [slug].</p>
      <Link href="/">← На главную</Link>
    </main>
  );
}
