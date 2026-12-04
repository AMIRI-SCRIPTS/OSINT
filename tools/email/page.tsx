"use client";

import { useState } from "react";
import ToolShell from "@/components/ToolShell";
import { Card, Empty, Field, KV, Note, Pill } from "@/components/ui";
import { getTool } from "@/lib/registry";
import type { EmailIntel } from "@/lib/types";

const tool = getTool("email")!;

export default function Page() {
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [data, setData] = useState<EmailIntel | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function run() {
    setBusy(true);
    setErr(null);
    try {
      const res = await fetch(`/api/email?q=${encodeURIComponent(q)}`);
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
      <Field value={q} onChange={setQ} onRun={run} placeholder={tool.placeholder} busy={busy} label="email" />
      <Note>{tool.hint}</Note>

      <div className="mt-7">
        {err && <Card tone="hit"><p className="font-mono text-[12px] text-alert">{err}</p></Card>}
        {!err && !data && <Empty />}
        {data && (
          <div className="grid gap-3 sm:grid-cols-2">
            <Card title="validation" tone={data.valid ? "ok" : "hit"}>
              <KV k="syntax" v={<Pill tone={data.valid ? "hit" : "miss"}>{data.valid ? "valid" : "invalid"}</Pill>} />
              <KV k="mx" v={data.mx.length || "none"} />
              <KV k="disposable" v={data.disposable ? "yes" : "no"} />
              <KV k="note" v={data.reason} />
            </Card>
            <Card title="linkage">
              <KV k="gravatar" v={data.gravatar === null ? "unknown" : data.gravatar ? "present" : "absent"} />
              <KV
                k="github guess"
                v={data.github ? <a className="text-lime underline" href={data.github.url} target="_blank" rel="noreferrer">profile</a> : "none"}
              />
            </Card>
            <div className="sm:col-span-2">
              <Card title="breach">
                <p className="font-mono text-[12px] text-neutral-300">{data.breachHint}</p>
              </Card>
            </div>
            {data.mx.length > 0 && (
              <div className="sm:col-span-2">
                <Card title="mx hosts">
                  {data.mx.map((m) => (
                    <p key={m} className="font-mono text-[12px] text-neutral-400">{m}</p>
                  ))}
                </Card>
              </div>
            )}
          </div>
        )}
      </div>
    </ToolShell>
  );
}