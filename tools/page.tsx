import Link from "next/link";
import { TOOLS } from "@/lib/registry";

export const metadata = { title: "Console — DETECTED" };

export default function Tools() {
  const groups = ["identity", "infrastructure", "utility"] as const;
  return (
    <div className="pt-10">
      <h1 className="font-mono text-2xl tracking-tight">Console</h1>
      <p className="mt-2 text-[13px] text-neutral-500">
        Pick a module. All collection happens server-side.
      </p>
      {groups.map((g) => (
        <section key={g} className="mt-10">
          <h2 className="border-b hair pb-2 font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
            {g}
          </h2>
          <div className="mt-3 grid gap-px bg-line sm:grid-cols-2">
            {TOOLS.filter((t) => t.category === g).map((t) => (
              <Link
                key={t.slug}
                href={`/tools/${t.slug}`}
                className="group bg-ink-950 p-5 hover:bg-ink-900"
              >
                <h3 className="font-mono text-[14px] text-neutral-200 group-hover:text-lime">
                  {t.name}
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-neutral-500">
                  {t.tagline}
                </p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}