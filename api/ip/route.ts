import { NextRequest } from "next/server";
import { isValidIp } from "@/lib/format";
import { reverseDns } from "@/lib/dns";
import { safeJson } from "@/lib/fetch";
import type { IpIntel } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function GET(req: NextRequest) {
  const ip = req.nextUrl.searchParams.get("q")?.trim() ?? "";
  if (ip && !isValidIp(ip)) return Response.json({ error: "invalid IPv4/IPv6" }, { status: 400 });

  const target = ip || "";
  const geo = await safeJson<IpIntel>(
    `http://ip-api.com/json/${encodeURIComponent(target)}?fields=status,message,country,regionName,city,lat,lon,timezone,isp,org,as,reverse,mobile,proxy,hosting,query`,
    9000,
  );

  if (!geo || (geo as unknown as { status?: string }).status === "fail") {
    return Response.json({ error: "lookup failed or private range" }, { status: 502 });
  }

  const ptr = ip ? await reverseDns(ip) : null;
  return Response.json({ ...geo, reverse: ptr ?? geo.reverse ?? null });
}