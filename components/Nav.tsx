"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

const navLinks = [
  { href: "/writing", label: "Writing" },
  { href: "/work-with-me", label: "Work with me" },
  { href: "/about", label: "About" },
  { href: "/photos", label: "Photos" },
] as const;

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/") {
    return null;
  }

  return (
    <header
      className={`sticky top-0 z-10 bg-background ${
        scrolled ? "border-b border-subtle" : ""
      }`}
    >
      <nav className="mx-auto flex max-w-content items-center justify-between gap-8 px-6 py-5 md:px-0">
        <Link
          href="/"
          className="shrink-0 font-semibold text-foreground no-underline"
        >
          Kyle Extrem
        </Link>
        <div className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2 text-sm">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-6">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="whitespace-nowrap text-foreground no-underline hover:underline"
              >
                {label}
              </Link>
            ))}
          </div>
          <span
            className="hidden h-4 w-px shrink-0 bg-[var(--border)] sm:block"
            aria-hidden="true"
          />
          <ThemeToggle className="-mr-1 shrink-0" />
        </div>
      </nav>
    </header>
  );
}
