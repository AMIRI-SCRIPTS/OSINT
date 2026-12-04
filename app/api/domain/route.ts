import { NextRequest } from "next/server";
import { resolve } from "@/lib/dns";
import { isValidDomain } from "@/lib/format";
import { safeFetch, safeJson } from "@/lib/fetch";
import type { DnsRecord, DomainIntel } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 60;

const TYPES = ["A", "AAAA", "MX", "TXT", "NS", "CAA"];

export async function GET(req: NextRequest) {
  const domain = req.nextUrl.searchParams.get("q")?.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/$/, "") ?? "";
  if (!domain) return Response.json({ error: "missing ?q" }, { status: 400 });
  if (!isValidDomain(domain)) return Response.json({ error: "invalid domain" }, { status: 400 });

  const recordSets = await Promise.all(TYPES.map((t) => resolve(domain, t)));
  const records: DnsRecord[] = recordSets.flat();

  const txt = records.filter((r) => r.type === "TXT").map((r) => r.value);
  const spf = txt.find((v) => v.toLowerCase().includes("v=spf1")) ?? null;

  const dmarcRecs = await resolve(`_dmarc.${domain}`, "TXT");
  const dmarc = dmarcRecs.find((r) => r.value.toLowerCase().includes("v=dmarc1"))?.value ?? null;

  const rdap = await safeJson<Record<string, unknown>>(
    `https://rdap.org/domain/${domain}`,
    12000,
  );

  const ct = await safeJson<{ name_value: string }[]>(
    `https://crt.sh/?q=${encodeURIComponent("%." + domain)}&output=json`,
    20000,
  );
  const subs = new Set<string>();
  for (const entry of ct ?? []) {
    for (const name of entry.name_value.split("\n")) {
      const n = name.trim().toLowerCase();
      if (n && !n.startsWith("*") && n !== domain) subs.add(n);
    }
  }

  const wb = await safeFetch(`https://archive.org/wayback/available?url=${domain}`, {}, 9000);
  const wbJson = wb?.ok ? ((await wb.json().catch(() => null)) as { archived_snapshots?: { closest?: { url: string } } } | null) : null;

  const out: DomainIntel = {
    domain,
    rdap,
    records,
    subdomains: [...subs].sort().slice(0, 200),
    spf,
    dmarc,
    wayback: wbJson?.archived_snapshots?.closest?.url ?? `https://web.archive.org/web/*/${domain}`,
  };
  return Response.json(out);
}