"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Каталог", match: (path: string) => path === "/" },
  {
    href: "/about",
    label: "Про магазин",
    match: (path: string) => path.startsWith("/about"),
  },
] as const;

function navLinkClass(active: boolean) {
  const base =
    "inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-offset-0";
  return active
    ? `${base} bg-accent/10 text-accent`
    : `${base} text-muted hover:text-ink`;
}

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center px-4 sm:px-6">
        <nav aria-label="Головна навігація" className="flex gap-1">
          {navItems.map((item) => {
            const active = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={navLinkClass(active)}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}