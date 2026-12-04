import { NextRequest } from "next/server";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import type { PhoneIntel } from "@/lib/types";

export const runtime = "nodejs";

const DEFAULT_REGION = "NL";

export async function GET(req: NextRequest) {
  const raw = req.nextUrl.searchParams.get("q")?.trim() ?? "";
  const region = (req.nextUrl.searchParams.get("region") ?? DEFAULT_REGION).toUpperCase();
  if (!raw) return Response.json({ error: "missing ?q" }, { status: 400 });

  const parsed = parsePhoneNumberFromString(raw, region as never);
  if (!parsed) {
    const out: PhoneIntel = {
      input: raw,
      valid: false,
      reason: `could not parse as ${region} number`,
      e164: null,
      national: null,
      country: null,
      region: null,
      carrierHint: "unknown",
      type: null,
    };
    return Response.json(out);
  }

  const type = parsed.getType();
  const out: PhoneIntel = {
    input: raw,
    valid: parsed.isValid(),
    reason: parsed.isValid() ? "valid for its region" : "parses but fails length/prefix rules",
    e164: parsed.number,
    national: parsed.formatNational(),
    country: parsed.country ?? null,
    region: parsed.countryCallingCode ? `+${parsed.countryCallingCode}` : null,
    carrierHint: "carrier not resolved offline",
    type: type ?? null,
  };
  return Response.json(out);
}