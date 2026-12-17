import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Мой первый проект Next.js",
  description: "Учебный проект по основам Next.js и App Router",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
