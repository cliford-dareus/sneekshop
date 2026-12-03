# sneekshop

Multi-vendor marketplace for clothing, sneakers, and accessories.

Built with **Next.js (App Router)**, **Prisma + MongoDB**, **NextAuth**, **Stripe Connect**, and **UploadThing**.

## Current Status (Dec 2026)

Core flows are functional:

- Storefront with product listing, categories, and a real product detail page
- Cart (cookie-based) with inventory checks
- Multi-seller Stripe checkout (PaymentIntents + application fees)
- Seller dashboard: store management, collections, billing/subscriptions, sales overview
- Auth (Google + email/password)
- Stripe Connect seller onboarding

Remaining polish / future work:

- Full dependency modernization (Next.js 15, Auth.js v5, latest Stripe, etc.)
- Zod validation on all Server Actions
- Search, reviews, order history for buyers, email notifications
- Better empty states and mobile UX

## Features

- Public storefront (products, categories, collections)
- Seller dashboard (store, collections, billing, sales)
- Cart + multi-seller checkout via Stripe PaymentIntents + application fees
- Seller subscriptions + Stripe Connect onboarding
- Auth (Google + email/password)

## Getting Started

### 1. Clone & install

```bash
git clone https://github.com/cliford-dareus/sneekshop.git
cd sneekshop
npm install
```

### 2. Environment variables

Copy the example file and fill in the values:

```bash
cp .env.example .env
```

Required:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | MongoDB connection string |
| `SECRET_KEY` / `NEXTAUTH_SECRET` | Random secret for NextAuth |
| `NEXT_PUBLIC_APP_URL` | e.g. `http://localhost:3000` |
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key |
| `STRIPE_WEBHOOK_SECRET` | From Stripe CLI or dashboard |
| UploadThing keys | From uploadthing.com |

Optional: Google OAuth credentials and Stripe Price IDs for subscription plans.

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
# or
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

## Project structure (high level)

```
src/
  app/
    (shop)/          # Public storefront
    (dashboard)/     # Seller dashboard
    (auth)/          # Sign in / sign up
    (checkout)/      # Cart & checkout
    _actions/        # Server Actions (cart, product, stripe, collection)
    api/             # NextAuth, register, uploadthing, stripe webhooks
  components/
  config/            # Site nav, categories, subscription plans
  libs/              # Prisma client, Stripe, env helpers, types
prisma/
  schema.prisma
```

## Scripts

- `npm run dev` – development server
- `npm run build` – production build
- `npm run start` – start production server
- `npm run lint` – ESLint
- `npm run stripe:listen` – forward Stripe webhooks to local

## Notes

- Cart is cookie-based (`cartId`) and stores line items as JSON. Inventory is checked on add/update.
- Sellers must have an active subscription and a connected Stripe account (`store_active`) before they can receive payments.
- Prefer `getAppUrl()` from `@/libs/env` instead of hardcoding URLs.

## License

Private / personal project.
