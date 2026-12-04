"use client";

import { useState } from "react";
import ToolShell from "@/components/ToolShell";
import { Card, Empty, Field, KV, Note } from "@/components/ui";
import { getTool } from "@/lib/registry";
import type { CryptoIntel } from "@/lib/types";

const tool = getTool("crypto")!;

export default function Page() {
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [data, setData] = useState<CryptoIntel | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function run() {
    setBusy(true);
    setErr(null);
    try {
      const res = await fetch(`/api/crypto?q=${encodeURIComponent(q)}`);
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
      <Field value={q} onChange={setQ} onRun={run} placeholder={tool.placeholder} busy={busy} label="address" />
      <Note>{tool.hint}</Note>

      <div className="mt-7">
        {err && <Card tone="hit"><p className="font-mono text-[12px] text-alert">{err}</p></Card>}
        {!err && !data && <Empty />}
        {data && (
          <Card title={data.chain}>
            <KV k="address" v={<span className="break-all">{data.address}</span>} />
            <KV k="balance" v={data.balance} />
            <KV k="tx count" v={data.txCount ?? "—"} />
            <KV k="explorer" v={<a className="text-lime underline" href={data.explorer} target="_blank" rel="noreferrer">open</a>} />
            <Note>{data.note}</Note>
          </Card>
        )}
      </div>
    </ToolShell>
  );
}