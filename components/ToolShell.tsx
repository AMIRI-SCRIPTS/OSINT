import Link from "next/link";
import type { Tool } from "@/lib/registry";

export default function ToolShell({
  tool,
  children,
}: {
  tool: Tool;
  children: React.ReactNode;
}) {
  return (
    <div className="pt-10">
      <Link
        href="/tools"
        className="font-mono text-[11px] text-neutral-600 transition-colors hover:text-crimson"
      >
        ← console
      </Link>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <h1 className="font-mono text-2xl tracking-tight text-neutral-100">{tool.name}</h1>
        <span className="border hair px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-neutral-500 transition-colors hover:border-crimson/40 hover:text-crimson">
          {tool.category}
        </span>
      </div>
      <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-neutral-500">
        {tool.tagline}
      </p>
      <div className="mt-7">{children}</div>
    </div>
  );
}
