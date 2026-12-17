import Counter from "./Counter";

async function getInfo() {
  return {
    title: "О проекте",
    description: "Данные получены на сервере без useEffect.",
  };
}

export default async function AboutPage() {
  const info = await getInfo();

  return (
    <main>
      <h1>{info.title}</h1>
      <p>{info.description}</p>
      <section className="panel">
        <h2>Client Component — счётчик</h2>
        <p>Нажимайте на кнопку, чтобы увеличить число кликов.</p>
        <Counter />
      </section>
    </main>
  );
}
