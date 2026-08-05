# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Vite dev server
npm run build    # production build to dist/
npm run preview  # serve the production build
npm run lint     # eslint over the repo
```

There is no test framework configured in this project.

## Architecture

React 19 + Vite SPA that browses cryptocurrency data from the public CoinGecko API. Plain JSX — no TypeScript, no state library, no data-fetching library. Every fetch is a bare `fetch` inside a `useEffect`, with the same local `loading` / `error` / data triple of `useState` calls.

**Routing** uses `react-router` v7 in its framework-less mode — imports come from `react-router`, *not* `react-router-dom`. `BrowserRouter` wraps the app in [src/main.jsx](src/main.jsx); routes are declared in [src/App.jsx](src/App.jsx) (`/`, `/about`, `/coin/:id`, `*`).

**Data flow is deliberately split:**
- The coin list lives in `App.jsx`. State for `coins`, `limit`, `filter`, and `sortBy` is lifted there and drilled into `HomePage` as props; `HomePage` is presentational plus derived filtering/sorting.
- The detail page ([src/pages/coin-details.jsx](src/pages/coin-details.jsx)) and the chart ([src/components/CoinChart.jsx](src/components/CoinChart.jsx)) each fetch independently off the `:id` route param, so visiting a coin triggers two separate requests.

**Only `limit` is a server-side concern.** The `useEffect` in `App.jsx` re-fetches when `limit` changes (it maps to CoinGecko's `per_page`). Filtering and sorting run client-side in [src/pages/home.jsx](src/pages/home.jsx) over the already-fetched page, so they never hit the network. The `sortBy` values (`market_cap_desc`, `price_asc`, …) are a local convention matched by a `switch` in `home.jsx` and enumerated in `SortSelector` — adding an option means editing both.

## API URLs

Two env vars in `.env` (committed — CoinGecko's public endpoints need no key):

- `VITE_COINS_API_URL` — the markets list endpoint, **already includes a query string** (`?vs_currency=usd`). Callers append further params with `&`.
- `VITE_COIN_API_URL` — the `/coins` base, appended to as `/${id}` and `/${id}/market_chart?...`.

## Conventions

- Components are PascalCase files under [src/components/](src/components/); pages are kebab-case files under [src/pages/](src/pages/). Everything is a default-exported arrow function.
- Selector components (`FilterInput`, `LimitSelector`, `SortSelector`) are controlled: they take a value prop plus an `onXChange` callback, and never hold state.
- All styling is global CSS in [src/index.css](src/index.css) keyed off className strings — no CSS modules or utility framework.
- Chart.js scales/elements must be registered via `ChartJS.register(...)` at module scope before use; `chartjs-adapter-date-fns` is imported for the time scale.
