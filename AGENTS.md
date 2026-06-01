# AGENTS.md

This document describes the ThreadCo clothing store project architecture for developers and AI agents.

## Project Overview

ThreadCo is a full-featured clothing e-commerce store built with TanStack Start and deployed on Netlify. It supports product browsing, a shopping cart, order placement (website and Telegram), and persists orders in a Netlify Database (Postgres via Drizzle ORM). A Telegram bot notification is sent on every order if the bot token and chat ID are configured.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start (SSR) |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Database | Netlify Database (Postgres) via Drizzle ORM |
| Language | TypeScript 5.9 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
├── db/
│   ├── index.ts          # Drizzle client (drizzle-orm/netlify-db adapter)
│   └── schema.ts         # Database schema — orders table
├── netlify/
│   └── database/
│       └── migrations/   # Auto-applied SQL migrations (Netlify runs these at deploy time)
├── public/
│   ├── favicon.ico
│   └── placeholder.png
├── src/
│   ├── components/
│   │   ├── BuyButton.tsx       # Legacy Stripe button (unused but kept)
│   │   ├── CartDrawer.tsx      # Slide-in cart sidebar
│   │   ├── Navbar.tsx          # Sticky navbar with cart icon and search
│   │   └── ProductCard.tsx     # Product tile with quick-add button
│   ├── context/
│   │   └── CartContext.tsx     # React context + localStorage-backed cart state
│   ├── data/
│   │   └── products.ts         # Static product catalog (12 items, 7 categories)
│   ├── lib/
│   │   ├── orders.ts           # placeOrder server function (DB + Telegram)
│   │   └── stripe.ts           # Legacy Stripe server fn (unused in current UI)
│   ├── routes/
│   │   ├── __root.tsx          # Root layout: wraps app in CartProvider + Navbar
│   │   ├── index.tsx           # Home page: hero, category tiles, featured products
│   │   ├── shop.tsx            # Product catalog with filtering and sorting
│   │   ├── checkout/
│   │   │   ├── index.tsx       # Checkout form (order placement)
│   │   │   ├── success.tsx     # Order confirmation page
│   │   │   └── cancel.tsx      # Cancelled order page
│   │   └── products/
│   │       └── $productId.tsx  # Product detail: size/color picker, add to cart
│   ├── router.tsx              # TanStack Router setup
│   └── styles.css              # Global Tailwind + scrollbar styles
├── drizzle.config.ts           # Drizzle Kit config: output → netlify/database/migrations
├── netlify.toml                # Build command and publish directory
└── tsconfig.json               # Strict TypeScript with @/* alias
```

## Key Concepts

### File-Based Routing (TanStack Router)

Routes map directly to files in `src/routes/`:

- `__root.tsx` — root layout; wraps everything in `CartProvider` and `Navbar`
- `index.tsx` — `/` — home page
- `shop.tsx` — `/shop` — filterable product catalog
- `products/$productId.tsx` — `/products/:id` — product detail
- `checkout/index.tsx` — `/checkout` — order form
- `checkout/success.tsx` — `/checkout/success` — order confirmation
- `checkout/cancel.tsx` — `/checkout/cancel` — cancelled state

### Cart State

Cart is managed via React Context (`src/context/CartContext.tsx`) and persisted to `localStorage` under the key `threadco_cart`. Cart items include `productId`, `name`, `image`, `price`, `size`, `color`, and `quantity`. Items with the same (productId, size, color) triplet are merged by quantity.

### Order Flow

1. User adds items to cart (any product detail page or quick-add on cards)
2. User opens cart drawer → clicks Checkout
3. Checkout page collects name, email, phone, and delivery address
4. `placeOrder` server function (`src/lib/orders.ts`) inserts a row into `orders` table and optionally sends a Telegram message
5. User is redirected to `/checkout/success?orderId=...`

### Telegram Integration

If `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` environment variables are set, each new order triggers a Telegram message with full order details. This is done inside the `placeOrder` server function with a fire-and-forget `fetch` — a Telegram failure does NOT fail the order.

To enable: create a Telegram bot via @BotFather, add the bot to a channel/group, and set:
- `TELEGRAM_BOT_TOKEN=<bot token>`
- `TELEGRAM_CHAT_ID=<chat or channel ID>`

### Database Schema

One table: `orders`. Key fields:

| Column | Type | Notes |
|--------|------|-------|
| id | serial PK | |
| customer_name | text | |
| customer_email | text | |
| customer_phone | text | |
| customer_address | text | |
| items | jsonb | Array of CartItem objects |
| total_amount | integer | In cents (price × 100) |
| status | text | Default: "pending" |
| source | text | "website" or "telegram" |
| created_at | timestamp | |

## Environment Variables

```
# Optional — Telegram order notifications
TELEGRAM_BOT_TOKEN=...
TELEGRAM_CHAT_ID=...

# Legacy — Stripe (not used in current UI)
STRIPE_SECRET_KEY=...
```

## Conventions

- Components: PascalCase, co-located with feature
- Server functions: `createServerFn` from `@tanstack/react-start`, co-located in `src/lib/`
- Import alias: `@/` maps to `src/`
- TypeScript strict mode — use `import type` for type-only imports
- No unused imports — `noUnusedLocals: true` is enforced
- Drizzle schema changes always require `npx drizzle-kit generate` followed by committing the migration file

## Development Commands

```bash
npm run dev    # Start dev server on port 3000 (Netlify CLI on 8888)
npm run build  # Production build
```
