import Link from "next/link";
import { site } from "@/lib/site";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Nav() {
  const showNow = site.now.items.length > 0;

  return (
    <nav className="border-b border-hairline">
      <div className="mx-auto flex max-w-[660px] items-center justify-between px-6 py-4">
        <Link href="/" className="text-[15px] font-medium no-underline hover:opacity-70">
          {site.name}
        </Link>
        <div className="flex items-center gap-1 text-[15px]">
          <Link href="/writing" className="px-2 text-muted no-underline hover:text-foreground">
            Writing
          </Link>
          <span className="text-muted">·</span>
          {showNow && (
            <>
              <Link href="/now" className="px-2 text-muted no-underline hover:text-foreground">
                Now
              </Link>
              <span className="text-muted">·</span>
            </>
          )}
          <Link href="/about" className="px-2 text-muted no-underline hover:text-foreground">
            About
          </Link>
          <span className="text-muted mx-1">·</span>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
