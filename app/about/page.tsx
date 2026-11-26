import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Про магазин — Smart Catalog",
  description: "Про Smart Catalog",
};

const linkClassName =
  "text-sm font-medium text-zinc-600 underline-offset-4 hover:text-zinc-900 hover:underline";

export default function AboutPage() {
  return (
    <div className="min-h-full bg-zinc-50 text-zinc-900">
      <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="mb-8">
          <Link href="/" className={linkClassName}>
            Назад до каталогу
          </Link>
        </p>
        <h1 className="mb-6 text-3xl font-semibold tracking-tight">
          Про магазин
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-zinc-600">
          Smart Catalog — каталог смартфонів, ноутбуків і навушників. Тут можна
          порівняти ціни, перевірити наявність товару та знайти акційні
          пропозиції.
        </p>
      </main>
    </div>
  );
}