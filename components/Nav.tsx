import Link from "next/link";

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b hair bg-ink-950/85 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-3.5">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-pulseRing rounded-full bg-lime" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
          </span>
          <span className="font-mono text-[13px] font-medium tracking-[0.18em]">DETECTED</span>
        </Link>
        <nav className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">
          <Link href="/tools" className="hover:text-lime">console</Link>
          <a
            href="https://github.com"
            className="hover:text-lime"
            target="_blank"
            rel="noreferrer"
          >
            source
          </a>
        </nav>
      </div>
    </header>
  );
}