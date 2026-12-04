"use client";

import { useState } from "react";
import ToolShell from "@/components/ToolShell";
import Scene from "@/components/Scene";
import { Card, Empty, Field, KV, Note, Pill } from "@/components/ui";
import { getTool } from "@/lib/registry";
import type { IpIntel } from "@/lib/types";

const tool = getTool("ip")!;

export default function Page() {
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [data, setData] = useState<IpIntel | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function run() {
    setBusy(true);
    setErr(null);
    try {
      const res = await fetch(`/api/ip?q=${encodeURIComponent(q)}`);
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
      <Field value={q} onChange={setQ} onRun={run} placeholder={tool.placeholder} busy={busy} label="ip address" />
      <Note>{tool.hint}</Note>

      <div className="mt-7">
        {err && <Card tone="hit"><p className="font-mono text-[12px] text-alert">{err}</p></Card>}
        {!err && !data && <Empty />}
        {data && (
          <div className="grid gap-3 sm:grid-cols-2">
            <Card title="geolocation">
              <div className="h-52">
                <Scene mode="marker" lat={data.lat} lon={data.lon} />
              </div>
              <KV k="coords" v={data.lat !== undefined ? `${data.lat?.toFixed(3)}, ${data.lon?.toFixed(3)}` : "—"} />
            </Card>
            <div className="space-y-3">
              <Card title="network">
                <KV k="ip" v={data.query} />
                <KV k="asn" v={data.as ?? "—"} />
                <KV k="org" v={data.org ?? "—"} />
                <KV k="isp" v={data.isp ?? "—"} />
                <KV k="ptr" v={data.reverse ?? "—"} />
              </Card>
              <Card title="classification">
                <KV k="hosting" v={<Pill tone={data.hosting ? "hit" : "miss"}>{data.hosting ? "yes" : "no"}</Pill>} />
                <KV k="proxy/vpn" v={<Pill tone={data.proxy ? "hit" : "miss"}>{data.proxy ? "yes" : "no"}</Pill>} />
                <KV k="mobile" v={data.mobile ? "yes" : "no"} />
                <KV k="location" v={[data.city, data.regionName, data.country].filter(Boolean).join(", ") || "—"} />
                <KV k="timezone" v={data.timezone ?? "—"} />
              </Card>
            </div>
          </div>
        )}
      </div>
    </ToolShell>
  );
}