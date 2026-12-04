import { safeJson } from "./fetch";
import type { DnsRecord } from "./types";

const DOH = "https://cloudflare-dns.com/dns-query";

interface DohAnswer {
  Answer?: { name: string; type: number; TTL: number; data: string }[];
  Status: number;
}

const TYPE_NAMES: Record<number, string> = {
  1: "A",
  2: "NS",
  5: "CNAME",
  6: "SOA",
  15: "MX",
  16: "TXT",
  28: "AAAA",
  257: "CAA",
};

export async function resolve(name: string, type: string): Promise<DnsRecord[]> {
  const url = `${DOH}?name=${encodeURIComponent(name)}&type=${type}`;
  const data = await safeJson<DohAnswer>(url, 7000);
  if (!data?.Answer) return [];
  return data.Answer.map((a) => ({
    type: TYPE_NAMES[a.type] ?? String(a.type),
    value: a.data,
    ttl: a.TTL,
  }));
}

export async function reverseDns(ip: string): Promise<string | null> {
  const parts = ip.split(".").reverse().join(".");
  const data = await safeJson<DohAnswer>(
    `${DOH}?name=${parts}.in-addr.arpa&type=PTR`,
    6000,
  );
  return data?.Answer?.[0]?.data?.replace(/\.$/, "") ?? null;
}

export async function mxHosts(domain: string): Promise<string[]> {
  const recs = await resolve(domain, "MX");
  return recs
    .map((r) => r.value.split(" ").pop() ?? "")
    .filter(Boolean)
    .map((h) => h.replace(/\.$/, ""));
}