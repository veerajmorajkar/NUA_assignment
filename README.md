# Summit Store — Product Detail Page

A production-quality PDP for a premium outdoor gear store, built with React 18, TypeScript, Vite, and SCSS Modules.

## Stack

- **React 18** with hooks
- **TypeScript** throughout
- **Vite** — dev server and build tool
- **SCSS Modules** — scoped styles per component, shared tokens via `_tokens.scss`
- **Context API + useReducer** — global cart state
- **localStorage** — cart and UI state persistence
- **Fake Store API** — product data

## Setup

Requires Node 18+.

```bash
git clone https://github.com/<your-username>/NUA_assignment.git
cd NUA_assignment
npm install
npm run dev
```

Dev server runs at `http://localhost:5173`.

```bash
npm run build    # TypeScript check + production build
npm run preview  # Preview production build locally
npm run test     # Unit tests via Vitest
```

## Features

- Image gallery with hover-to-zoom, thumbnail selection, mobile horizontal scroll + dot indicator
- Colour swatches, size picker with available / low stock / sold out states
- Quantity picker capped at available variant stock
- Add to Cart with mock async call, loading spinner, simulated random failure + error recovery
- Cart persisted to localStorage, rehydrated on page load
- URL deep-linking — colour and size written to query params via history.replaceState
- Two-column desktop layout (55/45), single column on mobile
- Shimmer skeleton loader matching PDP layout
- Accordion for below-fold details (Description, Specifications, Reviews)

## See Also

[DECISIONS.md](./DECISIONS.md) — architectural choices and honest trade-offs.
