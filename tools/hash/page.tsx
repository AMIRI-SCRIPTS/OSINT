"use client";

import { useEffect, useState } from "react";
import ToolShell from "@/components/ToolShell";
import { Card, Note } from "@/components/ui";
import { getTool } from "@/lib/registry";

const tool = getTool("hash")!;

function md5(input: string): string {
  const add = (a: number, b: number) => (a + b) & 0xffffffff;
  const rol = (n: number, c: number) => ((n << c) | (n >>> (32 - c))) & 0xffffffff;
  const bytes = new TextEncoder().encode(input);
  const len = bytes.length;
  const words: number[] = [];
  for (let i = 0; i < len; i++) words[i >> 2] |= bytes[i] << ((i % 4) * 8);
  words[len >> 2] |= 0x80 << ((len % 4) * 8);
  const bits = len * 8;
  const total = (((len + 8) >> 6) + 1) * 16;
  while (words.length < total) words.push(0);
  words[total - 2] = bits & 0xffffffff;
  words[total - 1] = (bits / 0x100000000) | 0;

  let a = 0x67452301, b = 0xefcdab89, c = 0x98badcfe, d = 0x10325476;
  const S = [7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21];
  const K = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) | 0);

  for (let chunk = 0; chunk < total; chunk += 16) {
    const M = words.slice(chunk, chunk + 16);
    let A = a, B = b, C = c, D = d;
    for (let i = 0; i < 64; i++) {
      let F: number, g: number;
      if (i < 16) { F = (B & C) | (~B & D); g = i; }
      else if (i < 32) { F = (D & B) | (~D & C); g = (5 * i + 1) % 16; }
      else if (i < 48) { F = B ^ C ^ D; g = (3 * i + 5) % 16; }
      else { F = C ^ (B | ~D); g = (7 * i) % 16; }
      const tmp = D;
      D = C;
      C = B;
      B = add(B, rol(add(add(A, F), add(K[i], M[g])), S[(i >> 4) * 4 + (i % 4)]));
      A = tmp;
    }
    a = add(a, A); b = add(b, B); c = add(c, C); d = add(d, D);
  }

  return [a, b, c, d]
    .flatMap((n) => Array.from({ length: 4 }, (_, i) => (n >>> (i * 8)) & 0xff))
    .map((x) => x.toString(16).padStart(2, "0"))
    .join("");
}

export default function Page() {
  const [q, setQ] = useState("");
  const [out, setOut] = useState<Record<string, string>>({});

  useEffect(() => {
    let alive = true;
    async function compute() {
      if (!q) { setOut({}); return; }
      const enc = new TextEncoder().encode(q);
      const buf = async (alg: string) =>
        Array.from(new Uint8Array(await crypto.subtle.digest(alg, enc)))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
      const [s1, s256] = await Promise.all([buf("SHA-1"), buf("SHA-256")]);
      if (!alive) return;
      setOut({
        md5: md5(q),
        sha1: s1,
        sha256: s256,
        base64: btoa(unescape(encodeURIComponent(q))),
        hex: Array.from(enc).map((b) => b.toString(16).padStart(2, "0")).join(""),
        url: encodeURIComponent(q),
        rot13: q.replace(/[a-z]/gi, (ch) => {
          const base = ch <= "Z" ? 65 : 97;
          return String.fromCharCode(((ch.charCodeAt(0) - base + 13) % 26) + base);
        }),
      });
    }
    compute();
    return () => { alive = false; };
  }, [q]);

  return (
    <ToolShell tool={tool}>
      <textarea
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={tool.placeholder}
        rows={3}
        className="w-full border hair bg-ink-900 px-4 py-3 font-mono text-[13px] text-neutral-100 placeholder:text-neutral-600 focus:border-lime focus:outline-none"
      />
      <Note>{tool.hint}</Note>

      <div className="mt-7 space-y-3">
        {Object.entries(out).map(([k, v]) => (
          <Card key={k} title={k}>
            <p className="break-all font-mono text-[12px] text-neutral-300">{v}</p>
          </Card>
        ))}
      </div>
    </ToolShell>
  );
}