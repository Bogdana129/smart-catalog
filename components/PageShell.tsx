import SiteHeader from "@/components/SiteHeader";

type PageShellProps = {
  children: React.ReactNode;
};

export default function PageShell({ children }: PageShellProps) {
  return (
    <div className="min-h-full bg-canvas text-ink">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10">
        {children}
      </main>
    </div>
  );
}