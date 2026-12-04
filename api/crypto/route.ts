import { NextRequest } from "next/server";
import { safeJson } from "@/lib/fetch";
import type { CryptoIntel } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 30;

const BTC = /^(bc1[a-z0-9]{25,62}|[13][a-km-zA-HJ-NP-Z1-9]{25,34})$/;
const ETH = /^0x[a-fA-F0-9]{40}$/;

export async function GET(req: NextRequest) {
  const addr = req.nextUrl.searchParams.get("q")?.trim() ?? "";
  if (!addr) return Response.json({ error: "missing ?q" }, { status: 400 });

  if (BTC.test(addr)) {
    const bal = await safeJson<{ [k: string]: number }>(
      `https://blockchain.info/q/addressbalance/${addr}`,
      9000,
    );
    const sat = typeof bal === "number" ? bal : null;
    const out: CryptoIntel = {
      address: addr,
      chain: "bitcoin",
      balance: sat === null ? "unknown" : `${(sat / 1e8).toFixed(8)} BTC`,
      txCount: null,
      explorer: `https://mempool.space/address/${addr}`,
      note: "balance from blockchain.info; tx history via explorer",
    };
    return Response.json(out);
  }

  if (ETH.test(addr)) {
    const info = await safeJson<{ coin_balance?: string; transaction_count?: number }>(
      `https://eth.blockscout.com/api/v2/addresses/${addr}`,
      9000,
    );
    const wei = info?.coin_balance ? Number(info.coin_balance) : null;
    const out: CryptoIntel = {
      address: addr,
      chain: "ethereum",
      balance: wei === null ? "unknown" : `${(wei / 1e18).toFixed(6)} ETH`,
      txCount: info?.transaction_count ?? null,
      explorer: `https://eth.blockscout.com/address/${addr}`,
      note: "balance from Blockscout",
    };
    return Response.json(out);
  }

  return Response.json({ error: "not a recognised BTC or ETH address" }, { status: 400 });
}