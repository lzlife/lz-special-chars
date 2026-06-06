# AGENTS.md

## What this is

ZTools host plugin — a special character picker that provides categorized symbols with one-click copy. React 19 + Vite 6 + TypeScript. ESM package (`"type": "module"`).

## Commands

```bash
npm run dev        # Vite dev server (port 5173, used by ZTools dev mode)
npm run build      # tsc && vite build
```

No test/lint/format/typecheck scripts. Run `npx tsc --noEmit` to typecheck manually.

## Architecture

- **Host dependency**: `window.services` (fs) and `window.ztools` are injected by the ZTools preload script (`public/preload/services.js`). These APIs do not exist in a plain browser.
- **Plugin manifest**: `public/plugin.json` declares 1 feature: `lz-special-chars`.
- **Entry point**: `src/main.tsx` → `src/App.tsx`
- **Symbol data**: `src/data/symbols.ts` exports `symbolsData` array — 20+ categories of special characters.
- **Copy logic**: `handleCopy` in `SpecialChars/index.tsx` — calls `window.ztools.copyText` first, falls back to `navigator.clipboard`.

## Key files

| Path | Purpose |
|------|---------|
| `public/plugin.json` | Plugin manifest — feature code, commands, preload path |
| `public/preload/services.js` | Backend — read/write text/image files |
| `src/App.tsx` | Root — routes by `action.code` |
| `src/SpecialChars/index.tsx` | Main view — grid, category nav, IntersectionObserver scroll sync |
| `src/data/symbols.ts` | Symbol dataset — category + symbol array |
| `src/components/ui/` | shadcn-style UI components (button, scroll-area, sonner) |
| `src/components/theme-provider.tsx` | next-themes wrapper for dark/light mode |

## Key conventions

- **Path alias**: `@/` maps to `src/` (configured in both `tsconfig.json` and `vite.config.js`).
- **Tailwind CSS v4**: No `tailwind.config.*` file. Theme is defined with CSS-native `@theme` directives in `src/main.css`.
- **Preload is CommonJS**: `public/preload/` has its own `package.json` with `"type"` not set (defaults to CJS). Do not convert to ESM.
- **Browser preview fallback**: `App.tsx` checks for `window.ztools` existence — if absent, renders the component directly for standalone dev.

## Gotchas

- The `@ztools-center/ztools-api-types` devDependency provides types for `window.services` and `window.ztools`. The actual APIs are injected at runtime by the ZTools host, not available in a plain browser.
- Symbol data lives in `src/data/symbols.ts` — add new categories by pushing to `symbolsData`. The page auto-renders them.
- The project has both `package-lock.json` and `pnpm-lock.yaml`. It was originally created with pnpm; stick to one lockfile when contributing.
