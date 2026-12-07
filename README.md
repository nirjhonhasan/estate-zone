# Estate Zone

A real estate website for Bangladesh. Visitors browse homes for sale and rent; signed-in customers request a visit, buy or rent, and pay online after an admin approves; admins manage properties, bookings, users, messages and payments from a dashboard.

Dark theme with gold accents, page transitions and scroll animations, and responsive down to 320px phones.

**Live:** website <https://estate-zone-omega.vercel.app> · API <https://estate-zone-server.vercel.app>

## Features

**For visitors**
- Animated homepage: search, categories, featured homes, live stats, cities, how it works, reviews
- Property list with filters in the URL (search, sale / rent, category, city, price, bedrooms, sort, pages)
- About and Contact pages (contact form, office map, FAQ, live "Open now" badge)

**For customers (sign-in required)**
- Sign up / sign in with email and password or Google
- Property details: photo gallery, key facts, amenities, map, similar homes
- Request a **visit**, **buy** or **rent**, then follow its status in the dashboard
- Pay online with **Stripe** once approved (card form on the site, styled dark and gold)
  - Sale homes: 10% booking money · Rent homes: first month's rent (max ৳9,99,999 per payment)
- Profile page

**For admins**
- Overview with real numbers (users, requests, revenue after refunds)
- Users: change roles
- Properties: add, edit, delete (photos as image links)
- Bookings: approve or reject requests
- Transactions: totals, Buy / Rent / Visit tabs, search, CSV download, live Stripe details per payment
- Messages: contact form messages and newsletter subscribers

## Tech stack

| Part | Tools |
|---|---|
| Website | Next.js 16 (App Router), React 19, JavaScript |
| Styling | Tailwind CSS 4, shadcn/ui (Base UI), lucide-react icons |
| Auth | Better Auth (email/password, Google, JWT plugin) |
| Database | MongoDB (official driver) |
| Payments | Stripe (Payment Element + webhook) |
| API server | [estate-server](../estate-server): Express 5 + MongoDB, checks JWTs with `jose` |

## How it fits together

```
Browser ──► Next.js site (this project) ──► MongoDB
                │   ▲
                │   └─ /api/auth/jwks (public keys)
                ▼            ▲
           estate-server ────┘ checks every JWT with those keys
```

- **Security**
  - `src/proxy.js` guards pages before they load: details, dashboard, profile and bookings need sign-in; admin pages need the admin role.
  - Every page and server action checks the user again on the server.
- **JWT**
  - The site issues a 15-minute token holding `id, name, email, role`.
  - `src/lib/token/serverToken.js` (server) and `src/lib/token/clientToken.js` (browser) send it to estate-server.
- **estate-server routes**
  - `GET /api/properties` is public.
  - `GET /api/properties/:id` needs a token.
  - Add / edit / delete need an admin token.

## Getting started

### 1. Requirements
- Node.js 20 or newer
- A MongoDB database (local or MongoDB Atlas)
- A Stripe account (test mode is fine)
- Optional: a Google OAuth client for "Continue with Google"

### 2. Install

```bash
npm install
```

### 3. Environment variables

Create a `.env` file in this folder (it is git-ignored, never commit it):

```bash
# MongoDB (include the database name)
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/estate-zone

# Better Auth
BETTER_AUTH_SECRET=a-long-random-string
BETTER_AUTH_URL=http://localhost:3000

# Google sign-in (redirect URI: <BETTER_AUTH_URL>/api/auth/callback/google)
GOOGLE_CLIENT_ID=
GOOGLE_SECRET=

# Stripe (test keys start with sk_test_ / pk_test_)
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHER_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# estate-server address
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 4. Start the API server

In the `estate-server` folder, set its `.env` file:

```bash
PORT=8000
MONGODB_URI=<same database as above>
AUTH_URL=http://localhost:3000
CLIENT_URL=http://localhost:3000
```

Then run:

```bash
npm install
npm run seed   # optional: adds sample properties
npm run dev
```

### 5. Start the website

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 6. Make yourself an admin

New accounts are always `customer`. Sign up, then set your role in MongoDB:

```js
db.user.updateOne({ email: "you@example.com" }, { $set: { role: "admin" } })
```

After that, other admins can change roles from **Dashboard → Users**.

### 7. Stripe webhook (local)

The pay page confirms payments by itself. The webhook is a backup, for when a customer closes the tab, and it also records refunds:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Put the `whsec_...` secret it prints into `STRIPE_WEBHOOK_SECRET`. Events used: `payment_intent.succeeded`, `charge.refunded`. In test mode, pay with card `4242 4242 4242 4242`, any future date and any CVC.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server at localhost:3000 |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` | Check the code with ESLint |
| `npm run format` | Tidy the code with Prettier |

## Project structure

```
src/
  app/                 pages and API routes (App Router)
    (main)/            public site: home, properties, about, contact
    (auth)/            login and register
    dashboard/         customer and admin dashboard
    api/               auth, bookings, Stripe webhook
    icon.svg           favicon
  components/          UI, one folder per area (home, properties, dashboard, ...)
    layout/Container   shared 1280px content width
    motion/            Reveal, CountUp, SpotlightCard, PageTransition
    ui/                shadcn/ui components
  lib/                 server logic: auth, db, properties, bookings, payments, actions/
    token/             JWT helpers (serverToken, clientToken, apiRequest)
  proxy.js             page protection (Next.js 16 proxy)
```

## Deploying (Vercel)

Both projects are on Vercel in the Singapore region (`sin1`, set in each `vercel.json`), close to Bangladesh.

1. **estate-server first:** in `estate-server`, run `vercel deploy --prod`. Env vars on Vercel: `MONGODB_URI`, `AUTH_URL`, `CLIENT_URL` (both = the website's live address). On Vercel the server exports the Express app instead of calling `listen()`.
2. **Then the website:** in `estate-zone`, run `vercel deploy --prod`. Env vars on Vercel: everything from `.env`, with `BETTER_AUTH_URL` = the live website address and `NEXT_PUBLIC_API_URL` = the live server address.
3. After changing an env var, deploy again so it takes effect.

`.vercelignore` keeps `.env` files from being uploaded.

## Before going live

- Replace the sample content:
  - office address and hours in `components/contact/contactInfo.js`
  - reviews in `components/home/homeData.js`
  - social links in `components/footer/footerData.js`
- Set the live addresses:
  - `BETTER_AUTH_URL` and `NEXT_PUBLIC_API_URL` on the website
  - `AUTH_URL` and `CLIENT_URL` on estate-server
- Use live Stripe keys, and add a webhook endpoint in the Stripe Dashboard for the events above.
- Add the live Google redirect URI to your Google OAuth client.

## Notes

- Prices are in Bangladeshi Taka (BDT). Dates and "this month" use Bangladesh time.
- More developer notes (conventions, caching rules, gotchas) are in [`AGENTS.md`](AGENTS.md).
