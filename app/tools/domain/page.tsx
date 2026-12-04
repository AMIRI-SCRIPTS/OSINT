"use client";

import { useState } from "react";
import ToolShell from "@/components/ToolShell";
import { Card, Empty, Field, KV, Note, Pill } from "@/components/ui";
import { getTool } from "@/lib/registry";
import type { DomainIntel } from "@/lib/types";

const tool = getTool("domain")!;

export default function Page() {
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [data, setData] = useState<DomainIntel | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function run() {
    setBusy(true);
    setErr(null);
    try {
      const res = await fetch(`/api/domain?q=${encodeURIComponent(q)}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "failed");
      setData(json);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const grouped = data
    ? data.records.reduce<Record<string, string[]>>((acc, r) => {
        (acc[r.type] ??= []).push(r.value);
        return acc;
      }, {})
    : {};

  return (
    <ToolShell tool={tool}>
      <Field value={q} onChange={setQ} onRun={run} placeholder={tool.placeholder} busy={busy} label="domain" />
      <Note>{tool.hint}</Note>

      <div className="mt-7">
        {err && <Card tone="hit"><p className="font-mono text-[12px] text-alert">{err}</p></Card>}
        {!err && !data && <Empty />}
        {data && (
          <div className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <Card title="mail posture" tone={data.dmarc ? "ok" : "warn"}>
                <KV k="spf" v={data.spf ? <Pill tone="hit">present</Pill> : <Pill tone="miss">none</Pill>} />
                <KV k="dmarc" v={data.dmarc ? <Pill tone="hit">present</Pill> : <Pill tone="miss">none</Pill>} />
                <KV
                  k="wayback"
                  v={<a className="text-lime underline" href={data.wayback} target="_blank" rel="noreferrer">snapshots</a>}
                />
              </Card>
              <Card title="registration">
                {data.rdap ? (
                  <>
                    <KV k="handle" v={String((data.rdap as { handle?: string }).handle ?? "—")} />
                    <KV k="status" v={String(((data.rdap as { status?: string[] }).status ?? ["—"])[0])} />
                    <KV k="rdap" v={<a className="text-lime underline" href={`https://rdap.org/domain/${data.domain}`} target="_blank" rel="noreferrer">raw</a>} />
                  </>
                ) : (
                  <p className="font-mono text-[12px] text-neutral-500">no RDAP answer (ccTLD or privacy)</p>
                )}
              </Card>
            </div>

            {Object.keys(grouped).length > 0 && (
              <Card title="dns records">
                {Object.entries(grouped).map(([type, values]) => (
                  <div key={type} className="mb-3 last:mb-0">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-lime">{type}</p>
                    {values.map((v, i) => (
                      <p key={i} className="break-all font-mono text-[11.5px] text-neutral-400">{v}</p>
                    ))}
                  </div>
                ))}
              </Card>
            )}

            <Card title={`certificate transparency — ${data.subdomains.length} hostnames`}>
              {data.subdomains.length === 0 ? (
                <p className="font-mono text-[12px] text-neutral-500">none indexed</p>
              ) : (
                <div className="grid gap-x-4 sm:grid-cols-2">
                  {data.subdomains.map((s) => (
                    <p key={s} className="break-all font-mono text-[11.5px] text-neutral-400">{s}</p>
                  ))}
                </div>
              )}
            </Card>
          </div>
        )}
      </div>
    </ToolShell>
  );
}