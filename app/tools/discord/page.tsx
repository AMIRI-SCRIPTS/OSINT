"use client";

import { useState } from "react";
import ToolShell from "@/components/ToolShell";
import { Card, Empty, Field, KV, Note, Pill } from "@/components/ui";
import { getTool } from "@/lib/registry";

const tool = getTool("discord")!;

interface Out {
  id: string;
  valid: boolean;
  createdAt: string;
  ageDays: number;
  ageYears: number;
  workerId: number;
  processId: number;
  defaultAvatar: number;
  source: string;
  resolved: {
    username: string;
    globalName: string | null;
    bot: boolean;
    avatarUrl: string | null;
    bannerUrl: string | null;
    accentColor: number | null;
    flags: string[];
  } | null;
}

export default function Page() {
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [data, setData] = useState<Out | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function run() {
    setBusy(true);
    setErr(null);
    try {
      const res = await fetch(`/api/discord?q=${encodeURIComponent(q)}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "failed");
      setData(json);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const pfp =
    data?.resolved?.avatarUrl ??
    (data ? `https://cdn.discordapp.com/embed/avatars/${data.defaultAvatar}.png` : null);

  return (
    <ToolShell tool={tool}>
      <Field value={q} onChange={setQ} onRun={run} placeholder={tool.placeholder} busy={busy} label="discord id" />
      <Note>{tool.hint}</Note>

      <div className="mt-7">
        {err && <Card tone="hit"><p className="font-mono text-[12px] text-alert">{err}</p></Card>}
        {!err && !data && <Empty />}
        {data && (
          <div className="grid gap-3 sm:grid-cols-2">
            <Card title="identity" tone={data.valid ? "ok" : "hit"}>
              {pfp && <img src={pfp} alt="" className="mb-3 h-16 w-16 border hair" />}
              <KV k="username" v={data.resolved?.username ?? "—"} />
              <KV k="display name" v={data.resolved?.globalName ?? "—"} />
              <KV k="bot" v={<Pill tone={data.resolved?.bot ? "hit" : "miss"}>{data.resolved?.bot ? "yes" : "no"}</Pill>} />
              <KV k="flags" v={data.resolved?.flags.length ? data.resolved.flags.join(", ") : "none"} />
              <KV k="source" v={data.source} />
            </Card>
            <Card title="snowflake">
              <KV k="created" v={new Date(data.createdAt).toUTCString()} />
              <KV k="age" v={`${data.ageYears} years (${data.ageDays} days)`} />
              <KV k="worker / process" v={`${data.workerId} / ${data.processId}`} />
              <KV k="raw id" v={<span className="break-all">{data.id}</span>} />
            </Card>
            {!data.resolved && (
              <div className="sm:col-span-2">
                <Card tone="warn">
                  <p className="font-mono text-[11.5px] text-warn">
                    Timestamp decoded from the ID, but no profile resolved. Set DISCORD_TOKEN for reliable lookups.
                  </p>
                </Card>
              </div>
            )}
          </div>
        )}
      </div>
    </ToolShell>
  );
}
