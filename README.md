# sneekshop

Multi-vendor marketplace for clothing, sneakers, and accessories.

Built with **Next.js (App Router)**, **Prisma + MongoDB**, **NextAuth**, **Stripe Connect**, and **UploadThing**.

## Current Status (Dec 2026)

Implemented features:

- Storefront with product listing, categories, and product detail pages
- Cart (cookie-based) with inventory checks
- Multi-seller Stripe checkout (PaymentIntents + application fees)
- Seller dashboard: store, collections, billing, sales with real order data
- Auth (Google + email/password)
- Stripe Connect seller onboarding
- **Buyer order history** (`/account/orders`)
- **Wishlist** (`/wishlist`)
- **Product reviews & ratings**
- **Search** (`/search`)
- **Seller public profiles** (`/sellers/[id]`)
- Order status field for tracking

Still recommended / future:

- Full dependency modernization (Next.js 15, Auth.js v5, etc.)
- Zod validation on all Server Actions
- Email notifications (order confirmations, seller alerts)
- Recently viewed products
- Inventory locking in Stripe webhook
- Better mobile UX and empty states

## Features

- Public storefront (products, categories, collections, search)
- Product detail with reviews and wishlist
- Seller public profiles
- Buyer order history
- Seller dashboard (store, collections, billing, sales)
- Cart + multi-seller checkout via Stripe
- Seller subscriptions + Stripe Connect
- Auth (Google + email/password)

## Getting Started

### 1. Clone & install

```bash
git clone https://github.com/cliford-dareus/sneekshop.git
cd sneekshop
npm install
```

### 2. Environment variables

```bash
cp .env.example .env
```

Fill in `DATABASE_URL`, `NEXTAUTH_SECRET`, Google OAuth credentials, Stripe keys, and UploadThing credentials. Generate a strong NextAuth secret with `openssl rand -base64 32`. In Google Cloud Console, register `http://localhost:3000/api/auth/callback/google` as an authorized redirect URI for local development and the matching HTTPS callback URL for production. Use HTTPS and a separate Google OAuth client for production. The MongoDB URL must include a database name in its path (for example, `/sneekshop` before any query parameters). For Atlas, use a database user created under Database Access (not your Atlas website login), include `authSource=admin`, and percent-encode any reserved characters in the username or password.

### 3. Database

```bash
npx prisma generate
npx prisma db push
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Stripe webhooks (local)

```bash
npm run stripe:listen
```

## Project structure

```
src/
  app/
    (shop)/          # Storefront, product, search, wishlist, orders, sellers
    (dashboard)/     # Seller dashboard
    (auth)/          # Auth
    (checkout)/      # Cart & checkout
    _actions/        # Server Actions
    api/
  components/
  config/
  libs/
prisma/schema.prisma
```

## Notes

- After schema changes, always run `npx prisma generate` and `npx prisma db push`.
- Cart is cookie-based. Inventory is checked on add/update.
- Sellers need an active subscription + connected Stripe account to receive payments.

## License

Private / personal project.
