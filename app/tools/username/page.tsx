"use client";

import { useState } from "react";
import ToolShell from "@/components/ToolShell";
import { Card, Empty, Field, Note, Pill } from "@/components/ui";
import { getTool } from "@/lib/registry";
import type { PlatformResult } from "@/lib/types";

const tool = getTool("username")!;

export default function Page() {
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [data, setData] = useState<{ hits: number; results: PlatformResult[] } | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function run() {
    setBusy(true);
    setErr(null);
    try {
      const res = await fetch(`/api/username?q=${encodeURIComponent(q)}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "failed");
      setData(json);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <ToolShell tool={tool}>
      <Field value={q} onChange={setQ} onRun={run} placeholder={tool.placeholder} busy={busy} label="handle" />
      <Note>{tool.hint}</Note>

      <div className="mt-7">
        {err && <Card tone="hit"><p className="font-mono text-[12px] text-alert">{err}</p></Card>}
        {!err && !data && <Empty />}
        {data && (
          <div className="space-y-3">
            <Card right={<span className="font-mono text-[11px] text-lime">{data.hits} hits / {data.results.length}</span>} title="platform matrix">
              <div className="grid gap-px bg-line sm:grid-cols-2">
                {data.results.map((r) => (
                  <a
                    key={r.name}
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-3 bg-ink-950 px-3 py-2 hover:bg-ink-800"
                  >
                    <span className="font-mono text-[12px] text-neutral-300">{r.name}</span>
                    <Pill tone={r.verdict}>{r.verdict}</Pill>
                  </a>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>
    </ToolShell>
  );
}