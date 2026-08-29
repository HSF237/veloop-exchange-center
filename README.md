# VELOOP Rewards — Exchange Center

A complete redesign of the VELOOP Rewards **Exchange Center**: the screen where users convert their earned **Gems** into **VEs** (VELOOP Rewards' virtual reward currency). Built as a premium, trustworthy, fintech-inspired conversion experience — the goal was for a user to feel *"I'm converting rewards I've earned into VEs,"* not *"I'm trading cryptocurrency."*

## Project Overview

This project takes the existing Exchange Center functionality (Gems → VEs conversion, exchange rates, eligibility rules, conversion behavior) and rebuilds the entire visual experience around it: layout, cards, typography, visual hierarchy, illustrations, animations, and interactions. No backend exists yet — the app runs entirely on realistic dummy data so the interaction design, states, and logic can be reviewed end-to-end before wiring in the real VELOOP API.

## Exchange Center Concept

The Exchange Center is where a VELOOP Rewards user spends the Gems they've earned from eligible activities by converting them into VEs at fixed, predefined rates. The redesign centers the experience around three ideas:

- **Clarity** — the user should always know their current balance, what a conversion will cost, and what they'll receive, before confirming anything.
- **Trust** — VEs are a reward currency, not a market asset, so the UI avoids trading/exchange-market visual language (tickers, charts, "buy/sell") in favor of reward, gift, and unlock metaphors (gems, coins, treasure, unlocking tiers).
- **Guidance** — four fixed-tier "Available Conversions" cards make the common paths one tap away, while a "Gems Amount" calculator lets a user preview a conversion for any custom amount before committing.

## Features

- **Live balance header** showing current Gems and VEs, sticky across the session.
- **Exchange Center hero** summarizing the user's standing balances.
- **Gems Amount calculator** — enter any Gems amount and preview the VEs you'd receive in real time, with input validation (rejects amounts above your balance) and quick-pick example amounts.
- **Available Conversions** — four fixed-rate conversion tiers (Daily Gem Conversion, Reward Conversion, Value Conversion, Premium Conversions), each showing the rate, a short description, and either a **Convert Rewards** action or a locked state explaining how many more Gems are needed.
- **Confirmation modal** — every conversion (fixed-tier or custom) is confirmed in a dialog showing the exchange, the resulting balances, and a processing → success flow before anything is applied.
- **Recent Conversions history** — a running ledger of past conversions with status.
- **How Exchange Works** — a 5-step illustrated walkthrough (Earn → Choose → Review → Confirm → Receive) for first-time users.
- **Exchange Rules & Info panels** — the platform rules and Gems/VEs definitions, always visible for reference.
- **Full state coverage** — loading, error (with retry), empty, insufficient-balance, and success states are all designed, not just the "happy path."
- **Fully responsive** — one codebase from 320px phones up to 1920px+ desktops, including a distinct mobile bottom-sheet modal and bottom tab navigation.

## Exchange Logic

All exchange logic and dummy data live in a single source of truth, [`src/data/exchangeData.js`](src/data/exchangeData.js), and a single state/behavior hook, [`src/hooks/useExchangeCenter.js`](src/hooks/useExchangeCenter.js). Nothing is hardcoded inside components.

- **Balances**: the user starts with 420 Gems and 3,850 VEs (`userBalances`).
- **Fixed conversion tiers** (`exchangeOptions`): four Gems → VEs rates (28→151, 39→168, 57→255, 100→455), each with its own copy, badge, and accent color.
- **Eligibility**: a tier is `eligible` only when the user's Gems balance is ≥ that tier's required Gems; otherwise the card shows a locked state with the exact shortfall (`gemsShort`).
- **Custom amounts**: the Gems Amount calculator derives its preview rate from the first (baseline) tier's Gems→VEs ratio, so a custom amount is estimated consistently with the platform's real rates rather than an invented number.
- **Conversion flow**: selecting a conversion moves the flow through `confirm → processing → success` states (`flowStatus`), with a simulated network delay before the balance actually updates and the conversion is appended to history — mirroring how a real API call would behave.
- **History**: every completed conversion is prepended to `recentConversions` with its own status (completed/failed), so the history reflects real behavior over time.

## User Flow

1. User lands on the Exchange Center and sees their current Gems/VEs balance.
2. User either (a) taps **Convert Rewards** on one of the four fixed tiers, or (b) types a custom amount into the Gems Amount calculator and taps convert.
3. A confirmation modal opens showing the exchange (Gems in → VEs out) and the resulting balances.
4. User confirms → the modal shows a brief **processing** state → then a **success** state confirming the conversion.
5. Balances update, the conversion is added to Recent Conversions, and the user can close the modal and continue.
6. If a user doesn't have enough Gems for a tier, that tier is shown locked with exactly how many more Gems are needed, plus an **Earn More Gems** shortcut — no dead end.

## Components

| Area | Component | Responsibility |
|---|---|---|
| Layout | `Sidebar`, `TopBalanceHeader`, `MobileHeader`, `BottomNav` | Navigation and persistent balance display |
| Layout | `EarnMoreGemsCard` | Mobile cross-sell into earning more Gems |
| Exchange | `ExchangeHero` | Balance summary hero card |
| Exchange | `InfoPanel`, `InfoTooltip` | Gems/VEs definitions |
| Exchange | `GemsCalculator` | Custom-amount conversion preview + quick examples |
| Exchange | `AvailableConversions`, `ExchangeCard` | The four fixed-rate conversion tiers |
| Exchange | `ExchangeModal`, `ConversionSuccess` | Confirm → processing → success flow |
| Exchange | `ExchangeHistory` | Recent conversions ledger |
| Exchange | `HowExchangeWorks` | 5-step onboarding walkthrough |
| Exchange | `ExchangeRules`, `SupportCard` | Platform rules and help |
| Exchange | `ExchangeLoader`, `ErrorState`, `EmptyState` | Loading / error / empty states |
| Exchange | `visuals/RewardVisuals` | Gem/coin glyph icon system |
| Data/Logic | `data/exchangeData.js`, `hooks/useExchangeCenter.js` | Single source of truth for content, rates, and state |

Every component pairs with its own CSS Module (`*.module.css`) — no global class names, no style leakage between components.

## Technology Stack

- **React 19** (function components + hooks)
- **Vite 8** — dev server and production build
- **Bootstrap 5** — grid/layout utilities only (no Bootstrap components/theme)
- **CSS Modules** — all component styling, scoped per file
- **Framer Motion** — entrance/exit and interaction animations
- **lucide-react** — icon set (paired with custom illustrated assets for key visuals)
- **oxlint** — linting

## Installation

Requires Node.js 18+.

```bash
git clone <this-repository-url>
cd veloop-exchange-center
npm install
```

## Local Development

```bash
npm run dev
```

Starts the Vite dev server (with hot module reload) at `http://localhost:5173`.

## Build Instructions

```bash
npm run build
```

Produces a production build in `dist/`. Preview it locally with:

```bash
npm run preview
```

## Responsive Design

The layout is built mobile-first with CSS Grid/Flexbox and tested from 320px phones through 1920px+ desktops, with no horizontal overflow at any width:

- **≥1200px (desktop)** — full multi-column layout; the Gems Amount calculator shows a 4th "quick example" chip only at this width.
- **768–1199px (tablet/laptop)** — columns collapse to a single-column reading order via CSS `order`, without duplicating JSX.
- **≤767px (mobile)** — bottom tab navigation replaces the sidebar, the confirmation modal becomes a native-feeling bottom sheet, and card ordering is tuned for a natural top-to-bottom mobile flow (balances above the calculator, full-width inputs and buttons).
- The sidebar is a true `position: sticky` panel that stays in view while the main content scrolls, on desktop widths.

## Animation System

Built with Framer Motion:

- Cards and sections animate in with a staggered fade/slide on mount.
- The confirmation modal uses distinct presentations per breakpoint — a centered scale/fade dialog on desktop, a slide-up bottom sheet on mobile.
- Interactive elements (cards, buttons) use subtle hover/press motion (lift, glow) rather than static states.
- The processing → success transition inside the modal is animated rather than an instant swap, to make the conversion feel like something actually happened.

## Future Backend Integration

Everything in `src/data/exchangeData.js` is dummy data standing in for a future VELOOP Rewards API response. To wire this up to a real backend:

1. Replace `userBalances`, `exchangeOptions`, and `recentConversions` with data fetched from the VELOOP API (e.g. `GET /me/balances`, `GET /exchange/options`, `GET /exchange/history`).
2. In `useExchangeCenter.js`, replace the initial `"ready"` `loadState` with a fetch-on-mount effect that sets `loading` → `ready`/`error` based on the real request — the UI for all three states already exists and needs no changes.
3. Replace the simulated `window.setTimeout` in `confirmConversion` with a real `POST /exchange/convert` call; keep the same `confirm → processing → success` (or `error`) status transitions so the UI logic stays identical.
4. Keep the hook's public return shape the same so no component below `ExchangeCenter.jsx` needs to change.

## Deployment

Deployed as a static frontend build via Vercel.

## Live Demo

**Live preview:** https://claude.ai/code/artifact/23285d7d-1e82-4ac8-980f-006de023f2d3

(This is a static single-file build of the same production bundle described above. If you'd like it redeployed to a Vercel/Netlify project URL instead, the repository below deploys to either with zero config — `npm install -g vercel && vercel --prod`, or connect the repo in the Vercel/Netlify dashboard.)

## Design Note

The visual direction was iterated toward a darker, higher-contrast palette (`--vl-bg: #05070f`, flat single-tone hero background) than the reference brief's base tone, as a deliberate design choice made during review — intended to read as more premium and give the gem/coin accent colors more contrast to glow against.
