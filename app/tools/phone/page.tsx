"use client";

import { useState } from "react";
import ToolShell from "@/components/ToolShell";
import { Card, Empty, Field, KV, Note, Pill } from "@/components/ui";
import { getTool } from "@/lib/registry";
import type { PhoneIntel } from "@/lib/types";

const tool = getTool("phone")!;

export default function Page() {
  const [q, setQ] = useState("");
  const [region, setRegion] = useState("NL");
  const [busy, setBusy] = useState(false);
  const [data, setData] = useState<PhoneIntel | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function run() {
    setBusy(true);
    setErr(null);
    try {
      const res = await fetch(`/api/phone?q=${encodeURIComponent(q)}&region=${region}`);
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
      <Field value={q} onChange={setQ} onRun={run} placeholder={tool.placeholder} busy={busy} label="phone" />
      <div className="mt-3 flex items-center gap-2">
        <span className="font-mono text-[11px] text-neutral-500">default region</span>
        <input
          value={region}
          onChange={(e) => setRegion(e.target.value.toUpperCase().slice(0, 2))}
          className="w-14 border hair bg-ink-900 px-2 py-1 font-mono text-[12px] focus:border-lime focus:outline-none"
        />
      </div>
      <Note>{tool.hint}</Note>

      <div className="mt-7">
        {err && <Card tone="hit"><p className="font-mono text-[12px] text-alert">{err}</p></Card>}
        {!err && !data && <Empty />}
        {data && (
          <Card title="parse" tone={data.valid ? "ok" : "hit"}>
            <KV k="valid" v={<Pill tone={data.valid ? "hit" : "miss"}>{data.valid ? "yes" : "no"}</Pill>} />
            <KV k="e164" v={data.e164 ?? "—"} />
            <KV k="national" v={data.national ?? "—"} />
            <KV k="country" v={data.country ?? "—"} />
            <KV k="line type" v={data.type ?? "unknown"} />
            <KV k="note" v={data.reason} />
          </Card>
        )}
      </div>
    </ToolShell>
  );
}