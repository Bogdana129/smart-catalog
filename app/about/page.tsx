import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Про магазин — Smart Catalog",
  description: "Про Smart Catalog",
};

export default function AboutPage() {
  return (
    <PageShell>
      <p className="mb-6">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline-offset-4 hover:underline"
        >
          Назад до каталогу
        </Link>
      </p>
      <h1 className="mb-5 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Про магазин
      </h1>
      <p className="max-w-prose text-base leading-relaxed text-muted sm:text-lg sm:leading-8">
        Smart Catalog — каталог смартфонів, ноутбуків і навушників. Тут можна
        порівняти ціни, перевірити наявність товару та знайти акційні
        пропозиції.
      </p>
    </PageShell>
  );
}