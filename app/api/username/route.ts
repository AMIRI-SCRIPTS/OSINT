import { NextRequest } from "next/server";
import { PLATFORMS } from "@/lib/platforms";
import { pool, safeFetch } from "@/lib/fetch";
import type { PlatformResult, Verdict } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 60;

const HANDLE = /^[a-z0-9._-]{1,40}$/i;

export async function GET(req: NextRequest) {
  const raw = req.nextUrl.searchParams.get("q")?.trim() ?? "";
  if (!raw) return Response.json({ error: "missing ?q" }, { status: 400 });
  if (!HANDLE.test(raw)) {
    return Response.json({ error: "handle allows a-z 0-9 . _ - only" }, { status: 400 });
  }

  const results = await pool(PLATFORMS, 8, async (p): Promise<PlatformResult> => {
    const url = p.url(raw);
    const res = await safeFetch(url, {}, 8000);
    if (!res) return { name: p.name, url, verdict: "unknown", status: null };

    let verdict: Verdict = "unknown";
    if (res.status === 404) verdict = "miss";
    else if (res.ok) {
      if (p.kind === "status") verdict = "hit";
      else {
        const body = await res.text().catch(() => "");
        if (p.kind === "jsonnull") verdict = body.trim() === "null" ? "miss" : "hit";
        else if (p.kind === "body-absent")
          verdict = p.negative && body.includes(p.negative) ? "miss" : "hit";
      }
    } else if (res.status >= 400) verdict = "miss";

    return { name: p.name, url, verdict, status: res.status };
  });

  const hits = results.filter((r) => r.verdict === "hit").length;
  return Response.json({ handle: raw, hits, total: results.length, results });
}