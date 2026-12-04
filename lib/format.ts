import { createHash } from "node:crypto";

export function md5(input: string): string {
  return createHash("md5").update(input).digest("hex");
}

export function sha256(input: string): string {
  return createHash("sha256").update(input).digest("hex");
}

export function isValidDomain(domain: string): boolean {
  return /^(?!-)[a-z0-9-]{1,63}(?<!-)(\.(?!-)[a-z0-9-]{1,63}(?<!-))+$/i.test(domain);
}

export function isValidIp(ip: string): boolean {
  if (/^(\d{1,3}\.){3}\d{1,3}$/.test(ip)) {
    return ip.split(".").every((o) => Number(o) >= 0 && Number(o) <= 255);
  }
  return /^[0-9a-f:]+$/i.test(ip) && ip.includes(":");
}

export function trimTo<T>(arr: T[], n: number): T[] {
  return arr.slice(0, n);
}