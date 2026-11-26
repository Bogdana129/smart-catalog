import Catalog from "@/components/Catalog";
import PageShell from "@/components/PageShell";

export default function Home() {
  return (
    <PageShell>
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Smart Catalog
      </h1>
      <Catalog />
    </PageShell>
  );
}