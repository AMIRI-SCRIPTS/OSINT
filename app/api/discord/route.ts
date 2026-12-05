import { NextRequest } from "next/server";
import { safeFetch } from "@/lib/fetch";

export const runtime = "nodejs";
export const maxDuration = 30;

const DISCORD_EPOCH = 1420070400000n;

const FLAGS: Record<number, string> = {
  1: "staff",
  2: "partner",
  4: "hypesquad events",
  8: "bug hunter 1",
  64: "hypesquad bravery",
  128: "hypesquad brilliance",
  256: "hypesquad balance",
  512: "early supporter",
  16384: "verified bot developer",
  131072: "verified bot",
  4194304: "active developer"
};

interface ApiUser {
  id: string;
  username: string;
  global_name?: string | null;
  bot?: boolean;
  avatar?: string | null;
  banner?: string | null;
  accent_color?: number | null;
  public_flags?: number;
}

function flagNames(bits: number): string[] {
  return Object.entries(FLAGS)
    .filter(([k]) => (bits & Number(k)) !== 0)
    .map(([, v]) => v);
}

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("q")?.trim() ?? "";
  if (!id) return Response.json({ error: "missing ?q" }, { status: 400 });
  if (!/^\d{17,20}$/.test(id)) {
    return Response.json({ error: "discord ids are 17-20 digits" }, { status: 400 });
  }

  const big = BigInt(id);
  const ms = Number((big >> 22n) + DISCORD_EPOCH);
  const createdAt = new Date(ms);
  const ageDays = Math.floor((Date.now() - ms) / 86400000);

  const base = {
    id,
    valid: true,
    createdAt: createdAt.toISOString(),
    ageDays,
    ageYears: Number((ageDays / 365.25).toFixed(1)),
    workerId: Number((big >> 17n) & 0x1fn),
    processId: Number((big >> 12n) & 0x1fn),
    defaultAvatar: Number((big >> 22n) % 6n)
  };

  const token = process.env.DISCORD_TOKEN;
  if (token) {
    const res = await safeFetch(`https://discord.com/api/v10/users/${id}`, {
      headers: { authorization: `Bot ${token}` }
    });
    if (res?.status === 404) {
      return Response.json({ ...base, valid: false, source: "api", resolved: null });
    }
    if (res?.ok) {
      const u = (await res.json().catch(() => null)) as ApiUser | null;
      if (u) {
        return Response.json({
          ...base,
          source: "api",
          resolved: {
            username: u.username,
            globalName: u.global_name ?? null,
            bot: Boolean(u.bot),
            avatarUrl: u.avatar
              ? `https://cdn.discordapp.com/avatars/${id}/${u.avatar}.png?size=256`
              : null,
            bannerUrl: u.banner
              ? `https://cdn.discordapp.com/banners/${id}/${u.banner}.png?size=600`
              : null,
            accentColor: u.accent_color ?? null,
            flags: flagNames(u.public_flags ?? 0)
          }
        });
      }
    }
  }

  const page = await safeFetch(`https://discord.com/users/${id}`, {}, 9000);
  if (!page?.ok) {
    return Response.json({ ...base, source: "snowflake", resolved: null });
  }
  const html = await page.text().catch(() => "");
  const title = html.match(/<meta[^>]+property="og:title"[^>]+content="([^"]*)"/i)?.[1] ?? null;
  const handle = title?.match(/\(@([\w.]+)\)/)?.[1] ?? null;

  return Response.json({
    ...base,
    source: handle ? "scrape" : "snowflake",
    resolved: handle
      ? {
          username: handle,
          globalName: title?.replace(/\s*\(@[\w.]+\)$/, "") ?? null,
          bot: false,
          avatarUrl: null,
          bannerUrl: null,
          accentColor: null,
          flags: []
        }
      : null
  });
}