import Link from "next/link";
import Scene from "@/components/Scene";
import { TOOLS } from "@/lib/registry";

export default function Home() {
  return (
    <div>
      <section className="relative -mx-5 overflow-hidden hair border-b">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute inset-0 opacity-90">
          <Scene mode="hero" />
        </div>
        <div className="relative mx-auto max-w-6xl px-5 py-24 md:py-32">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-lime">
            open source intelligence
          </p>
          <h1 className="mt-5 font-mono text-5xl font-medium leading-[0.95] tracking-tight md:text-7xl">
            DETECTED
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-neutral-400">
            Seven collection modules over public sources. No accounts, no keys, no
            telemetry. Self-host it, fork it, extend it.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/tools"
              className="bg-lime px-5 py-2.5 font-mono text-[12px] font-medium text-ink-950 hover:bg-lime/85"
            >
              open console →
            </Link>
            <a
              href="#modules"
              className="hair border px-5 py-2.5 font-mono text-[12px] text-neutral-300 hover:border-lime hover:text-lime"
            >
              read the modules
            </a>
          </div>
        </div>
      </section>

      <section id="modules" className="py-16">
        <div className="flex items-baseline justify-between hair border-b pb-4">
          <h2 className="font-mono text-[12px] uppercase tracking-[0.22em] text-neutral-400">
            collection modules
          </h2>
          <span className="font-mono text-[11px] text-neutral-600">
            {TOOLS.length} active
          </span>
        </div>
        <div className="mt-6 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((t, i) => (
            <Link
              key={t.slug}
              href={`/tools/${t.slug}`}
              className="group bg-ink-950 p-6 transition-colors hover:bg-ink-900"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-neutral-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-600 group-hover:text-lime">
                  {t.category}
                </span>
              </div>
              <h3 className="mt-4 font-mono text-[15px] text-neutral-100 group-hover:text-lime">
                {t.name}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-neutral-500">
                {t.tagline}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}