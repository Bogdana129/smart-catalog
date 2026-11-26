import Link from "next/link";
import Catalog from "@/components/Catalog";

const linkClassName =
  "text-sm font-medium text-zinc-600 underline-offset-4 hover:text-zinc-900 hover:underline";

export default function Home() {
  return (
    <div className="min-h-full bg-zinc-50 text-zinc-900">
      <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-10 flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-3xl font-semibold tracking-tight">Smart Catalog</h1>
          <Link href="/about" className={linkClassName}>
            Про магазин
          </Link>
        </div>
        <Catalog />
      </main>
    </div>
  );
}