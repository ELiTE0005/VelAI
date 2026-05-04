# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

VeilAI is a mobile-first AI-powered music streaming SPA with Web3 crypto tipping. Users discover AI-curated playlists and tip artists in ETH/MATIC via MetaMask. The app is frontend-only with mock data — no backend or real music playback.

## Commands

```bash
npm run dev      # Start Vite dev server
npm run build    # Production build
```

Package manager: `pnpm` (pnpm-workspace.yaml present).

## Architecture

**Stack:** React 18 + TypeScript + Vite + React Router 7 + Tailwind CSS v4

**Component tree:**
```
App (WalletProvider)
└── Root → MobileShell → <Outlet>
    └── Page components wrap with PageLayout (includes BottomNav)
```

**Global state:** `src/app/context/WalletContext.tsx` — manages MetaMask connection, wallet address, ETH/MATIC balances, and chain ID. Persists wallet address to `localStorage`. All other state is local `useState`.

**Routing:** 12 routes in `src/app/routes.tsx`. Index (`/`) is `LoginScreen`; main app routes are `/home`, `/ai`, `/player`, `/artist`, `/tip`, `/wallet`, `/crypto`, `/profile`, `/dashboard`, `/recommendations`, `/analytics`.

**Web3:** `src/utils/walletUtils.ts` uses ethers.js v6 with `window.ethereum` (MetaMask). Supports Ethereum mainnet, Sepolia, Polygon, and Polygon Amoy (80002).

## Key Directories

- `src/app/pages/` — 13 route-level screen components (~2,900 LOC total); `CryptoWalletScreen.tsx` is the largest at ~600 LOC
- `src/app/components/ui/` — 50+ shadcn/ui component primitives (copy-paste, not a published package)
- `src/app/components/figma/` — Figma-exported layout components
- `src/styles/` — `theme.css` holds CSS variables; `fonts.css` loads the Sora font

## Styling Conventions

- Tailwind CSS v4 (configured via `@tailwindcss/vite` plugin — no `tailwind.config.*` file needed)
- Dark theme: `#07080e` background, purple `#4f1bb4` + cyan accents
- Font: Sora — applied as inline `style={{ fontFamily: 'Sora,sans-serif' }}` on top-level elements
- Use `cn()` (`tailwind-merge` + `clsx`) for conditional class merging — imported from `@/app/components/ui/utils`
- Icons exclusively from `lucide-react`

## Vite Config Notes

- Path alias `@` → `./src`
- Custom Figma asset resolver maps `figma:asset/*` imports to `/src/assets`

## Data & Backend

All data (playlists, artists, tracks, transaction history) is **hardcoded mock data** inside each page component. There are no API calls, no `.env` files, and no backend services wired up.
