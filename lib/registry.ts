export interface Tool {
  slug: string;
  name: string;
  tagline: string;
  category: "identity" | "infrastructure" | "utility";
  placeholder: string;
  hint: string;
}

export const TOOLS: Tool[] = [
  { slug: "username", name: "Username sweep", tagline: "Check a handle across 30 platforms in parallel.", category: "identity", placeholder: "ghostwire_", hint: "Status-based heuristic. Verify hits manually — some sites return 200 for missing users." },
  { slug: "email", name: "Email intel", tagline: "MX validation, disposable detection, Gravatar and GitHub linkage.", category: "identity", placeholder: "j.carter@proton.me", hint: "No HIBP key required. Set HIBP_KEY to enable breach counts." },
  { slug: "discord", name: "Discord ID", tagline: "Snowflake timestamp decode plus optional profile resolution.", category: "identity", placeholder: "288471992104", hint: "Creation time decodes with no credentials. Set DISCORD_TOKEN for username, avatar and flags." },
  { slug: "phone", name: "Phone parser", tagline: "Offline E.164 normalisation, region and line type.", category: "identity", placeholder: "+31 6 1234 5678", hint: "Runs entirely on the server, no external lookup." },
  { slug: "domain", name: "Domain recon", tagline: "RDAP, DNS, SPF/DMARC posture and certificate transparency.", category: "infrastructure", placeholder: "northgate-io.com", hint: "Certificate transparency often reveals internal hostnames." },
  { slug: "ip", name: "IP intelligence", tagline: "Geo, ASN, PTR and hosting/proxy classification with a globe fix.", category: "infrastructure", placeholder: "185.212.44.19", hint: "Private ranges return no geo. Leave blank to resolve your own edge." },
  { slug: "crypto", name: "Crypto address", tagline: "Chain detection, balance and transaction count.", category: "infrastructure", placeholder: "bc1q...", hint: "BTC and ETH only. Reads public explorer APIs." },
  { slug: "hash", name: "Hash and encode", tagline: "MD5, SHA-1, SHA-256, base64, hex, URL, ROT13.", category: "utility", placeholder: "text to digest", hint: "Runs entirely in your browser. Nothing is transmitted." }
];

export function getTool(slug: string): Tool | undefined {
  return TOOLS.find((t) => t.slug === slug);
}
