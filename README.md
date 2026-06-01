# ThreadCo — Premium Clothing Store

A full-featured clothing e-commerce store with product browsing, a shopping cart, and order placement via website or Telegram.

## Features

- **Product catalog** — 12 clothing items across 7 categories (sneakers, tops, hoodies, outerwear, pants, shorts, accessories)
- **Shopping cart** — persistent cart with size and color selection, quantity management, slide-in drawer
- **Checkout** — order form that saves to a Netlify Postgres database
- **Telegram orders** — orders are sent to a Telegram bot (optional, via env vars)
- **Filtering & search** — filter by category, gender, sale, or new arrivals; sort by price or newest
- **Responsive design** — mobile-first, inspired by premium sportswear brands

## Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/start) (SSR + React 19)
- **Routing**: TanStack Router v1 (file-based)
- **Styling**: Tailwind CSS 4
- **Database**: Netlify Database (Postgres) with Drizzle ORM
- **Deployment**: Netlify

## Running Locally

```bash
# Install dependencies
npm install

# Start dev server (Netlify CLI recommended for full feature support)
netlify dev
# or
npm run dev
```

The app runs on `http://localhost:8888` (Netlify CLI) or `http://localhost:3000` (Vite).

## Environment Variables

Create a `.env` file for local development:

```env
# Optional: Telegram order notifications
TELEGRAM_BOT_TOKEN=your_bot_token
TELEGRAM_CHAT_ID=your_chat_id
```

### Setting up Telegram

1. Message [@BotFather](https://t.me/BotFather) on Telegram to create a bot and get the token
2. Add the bot to a channel or group
3. Get the chat ID (e.g., using `https://api.telegram.org/bot<TOKEN>/getUpdates`)
4. Set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` in Netlify environment variables

## Adding Products

Edit `src/data/products.ts` to add or modify products. Each product supports:
- Multiple sizes and colors
- New/bestseller badges
- Original price for sale display
- Multiple product images

## Database

Orders are stored in Netlify Database (auto-provisioned Postgres). After any schema change in `db/schema.ts`, run:

```bash
npx drizzle-kit generate
```

Migrations in `netlify/database/migrations/` are applied automatically at deploy time.
