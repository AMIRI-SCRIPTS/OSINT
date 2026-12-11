"use client";

import clsx from "clsx";

export function Field({
  value,
  onChange,
  onRun,
  placeholder,
  busy,
  label,
}: {
  value: string;
  onChange: (v: string) => void;
  onRun: () => void;
  placeholder: string;
  busy: boolean;
  label: string;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onRun();
      }}
      className="flex flex-col gap-2 sm:flex-row"
    >
      <label className="sr-only" htmlFor="q">{label}</label>
      <input
        id="q"
        value={value}
        spellCheck={false}
        autoComplete="off"
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 border hair bg-ink-900 px-4 py-3 font-mono text-[13px] text-neutral-100 placeholder:text-neutral-600 transition-shadow focus:border-crimson focus:shadow-[0_0_0_3px_rgba(255,45,85,0.15)] focus:outline-none"
      />
      <button
        type="submit"
        disabled={busy || !value.trim()}
        className="bg-crimson px-6 py-3 font-mono text-[12px] font-medium text-white transition-all hover:bg-crimson/85 hover:shadow-[0_0_24px_rgba(255,45,85,0.45)] disabled:opacity-40 disabled:shadow-none"
      >
        {busy ? "running…" : "run"}
      </button>
    </form>
  );
}

export function Card({
  title,
  children,
  tone = "default",
  right,
}: {
  title?: string;
  children: React.ReactNode;
  tone?: "default" | "hit" | "warn" | "ok";
  right?: React.ReactNode;
}) {
  return (
    <div
      className={clsx(
        "border bg-ink-900/60 p-4",
        tone === "default" && "hair",
        tone === "hit" && "border-alert/40",
        tone === "warn" && "border-warn/40",
        tone === "ok" && "border-ok/40",
      )}
    >
      {(title || right) && (
        <div className="mb-3 flex items-center justify-between gap-3">
          {title && (
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
              {title}
            </h3>
          )}
          {right}
        </div>
      )}
      {children}
    </div>
  );
}

export function KV({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b hair py-1.5 last:border-0">
      <span className="font-mono text-[11px] text-neutral-500">{k}</span>
      <span className="text-right font-mono text-[12px] text-neutral-200">{v}</span>
    </div>
  );
}

export function Pill({ tone, children }: { tone: "hit" | "miss" | "unknown"; children: React.ReactNode }) {
  return (
    <span
      className={clsx(
        "border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em]",
        tone === "hit" && "border-alert/50 text-alert",
        tone === "miss" && "border-line text-neutral-600",
        tone === "unknown" && "border-warn/50 text-warn",
      )}
    >
      {children}
    </span>
  );
}

export function Note({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-3 font-mono text-[11px] leading-relaxed text-neutral-600">{children}</p>
  );
}

export function Empty() {
  return (
    <div className="border border-dashed hair px-4 py-12 text-center font-mono text-[11px] text-neutral-600">
      awaiting input
    </div>
  );
}
