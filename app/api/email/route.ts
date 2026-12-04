import { NextRequest } from "next/server";
import { mxHosts } from "@/lib/dns";
import { isDisposable } from "@/lib/disposable";
import { md5 } from "@/lib/format";
import { safeFetch, safeJson } from "@/lib/fetch";
import type { EmailIntel } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 30;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function GET(req: NextRequest) {
  const email = req.nextUrl.searchParams.get("q")?.trim().toLowerCase() ?? "";
  if (!email) return Response.json({ error: "missing ?q" }, { status: 400 });

  const valid = EMAIL.test(email);
  const [local, domain = ""] = email.split("@");
  const out: EmailIntel = {
    email,
    valid,
    reason: valid ? "syntax ok" : "fails RFC 5322 shape",
    mx: [],
    disposable: false,
    gravatar: null,
    breachHint: "set HIBP_KEY to enable breach counts",
    github: null,
  };

  if (!valid) return Response.json(out);

  out.mx = await mxHosts(domain);
  out.disposable = isDisposable(domain);
  if (!out.mx.length) out.reason = "no MX records — domain cannot receive mail";

  const g = await safeFetch(`https://gravatar.com/avatar/${md5(email)}?d=404`, {}, 7000);
  out.gravatar = g ? g.status === 200 : null;

  const gh = await safeJson<{ login: string; name?: string; company?: string }>(
    `https://api.github.com/search/users?q=${encodeURIComponent(local)}+in:login`,
    9000,
  );
  if (gh) {
    const first = (gh as unknown as { items?: { login: string; html_url: string }[] }).items?.[0];
    if (first) out.github = { name: "GitHub", url: first.html_url, verdict: "hit", status: 200 };
  }

  const key = process.env.HIBP_KEY;
  if (key) {
    const b = await safeFetch(
      `https://haveibeenpwned.com/api/v3/breachedaccount/${encodeURIComponent(email)}?truncateResponse=true`,
      { headers: { "hibp-api-key": key } },
      9000,
    );
    if (b?.status === 200) {
      const list = (await b.json().catch(() => [])) as { Name: string }[];
      out.breachHint = list.length
        ? `${list.length} breach(es): ${list.map((x) => x.Name).slice(0, 6).join(", ")}`
        : "no known breaches";
    } else if (b?.status === 404) out.breachHint = "no known breaches";
  }

  return Response.json(out);
}