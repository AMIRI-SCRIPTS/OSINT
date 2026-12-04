# Adding a tool

DETECTED is registry-driven. To add a module:

1. Append an entry to `lib/registry.ts` (slug, name, tagline, category, placeholder, hint).
2. Add `app/api/<slug>/route.ts` exporting `GET`. Return `Response.json(...)`.
   - Use `safeFetch` / `safeJson` from `lib/fetch.ts` so timeouts and the
     user-agent are handled. Never call third-party APIs from the browser.
   - Set `export const runtime = "nodejs"` and a `maxDuration` ceiling.
3. Add `app/tools/<slug>/page.tsx`. Start with `"use client"`, render
   `<ToolShell tool={tool}>` and reuse `Field`, `Card`, `KV`, `Pill`, `Note`,
   `Empty` from `components/ui.tsx`.
4. Document the source in the tool `hint` so results stay interpretable.

Keep every module key-free. If a source needs a key, make it optional and
degrade gracefully when `process.env` is empty.