# Aether AI — Ideas Into Intelligence

Marketing site for Aether AI, an AI-first technology and digital innovation
studio building AI agents, automation, custom software, SaaS and data
platforms.

## Stack

React 19 · TanStack Start (SSR + file-based routing) · Tailwind CSS v4 ·
shadcn/ui (Radix) · Vite · nitro (Cloudflare module build target)

## Development

Requires Node.js 20+.

```sh
npm install
npm run dev        # dev server on http://localhost:8080
```

Other scripts:

```sh
npm run build      # production build into .output/
npm run preview    # serve the production build
npm run lint       # eslint
npm run format     # prettier
```

## Layout

| Path | What |
| --- | --- |
| `src/routes/` | file-based routes; `__root.tsx` is the app shell |
| `src/components/agency/` | page sections (Hero, Services, Work, …) |
| `src/components/ui/` | shadcn/ui primitives |
| `src/styles.css` | design tokens (oklch) + Tailwind theme |
| `src/server.ts`, `src/start.ts` | SSR entry and request middleware |

`src/routeTree.gen.ts` is generated — don't edit it by hand.
