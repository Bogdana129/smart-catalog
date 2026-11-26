import Catalog from "@/components/Catalog";

export default function Home() {
  return (
    <div className="min-h-full bg-zinc-50 text-zinc-900">
      <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <h1 className="mb-10 text-center text-3xl font-semibold tracking-tight sm:text-left">
          Smart Catalog
        </h1>
        <Catalog />
      </main>
    </div>
  );
}