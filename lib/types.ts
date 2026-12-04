export type Verdict = "hit" | "miss" | "unknown";

export interface PlatformResult {
  name: string;
  url: string;
  verdict: Verdict;
  status: number | null;
}

export interface IpIntel {
  query: string;
  country?: string;
  regionName?: string;
  city?: string;
  lat?: number;
  lon?: number;
  timezone?: string;
  isp?: string;
  org?: string;
  as?: string;
  reverse?: string;
  mobile?: boolean;
  proxy?: boolean;
  hosting?: boolean;
}

export interface DnsRecord {
  type: string;
  value: string;
  ttl?: number;
}

export interface DomainIntel {
  domain: string;
  rdap: Record<string, unknown> | null;
  records: DnsRecord[];
  subdomains: string[];
  spf: string | null;
  dmarc: string | null;
  wayback: string;
}

export interface EmailIntel {
  email: string;
  valid: boolean;
  reason: string;
  mx: string[];
  disposable: boolean;
  gravatar: boolean | null;
  breachHint: string;
  github: PlatformResult | null;
}

export interface PhoneIntel {
  input: string;
  valid: boolean;
  reason: string;
  e164: string | null;
  national: string | null;
  country: string | null;
  region: string | null;
  carrierHint: string;
  type: string | null;
}

export interface CryptoIntel {
  address: string;
  chain: string;
  balance: string;
  txCount: number | null;
  explorer: string;
  note: string;
}