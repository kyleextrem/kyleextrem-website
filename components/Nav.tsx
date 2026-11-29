import Link from "next/link";

export function Nav() {
  return (
    <nav className="border-b border-border">
      <div className="mx-auto flex max-w-[650px] items-center justify-between px-6 py-4">
        <Link href="/" className="text-[15px] font-medium text-foreground no-underline">
          Kyle Extrem
        </Link>
        <div className="flex items-center gap-6 text-[15px]">
          <Link href="/writing" className="text-secondary no-underline hover:text-foreground">
            Writing
          </Link>
          <Link href="/about" className="text-secondary no-underline hover:text-foreground">
            About
          </Link>
        </div>
      </div>
    </nav>
  );
}
