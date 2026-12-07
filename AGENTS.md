<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Project: Estate Zone (real estate app)

### Stack
- **Next.js 16.5** (App Router, `src/app`), React 19.3, React Compiler on. `next.config.mjs` enables `cacheComponents` and `partialPrefetching` — check the docs in `node_modules/next/dist/docs/` before using caching or data-fetching APIs.
- **Language**: mostly JavaScript (`.js` / `.jsx`). `allowJs` is on and auth files are `.ts`; `strict` is off. shadcn is set to `"tsx": false`, so generated components are `.jsx`.
- **Import alias**: `@/*` → `./src/*`, set in `tsconfig.json`. Next.js reads `tsconfig.json` and ignores `jsconfig.json` when both exist.
- **Styling**: Tailwind CSS v4 through `@tailwindcss/turbopack`. There is no `tailwind.config` file: theme tokens live in `src/app/globals.css` (`@theme inline`, CSS variables, `.dark` variant via `@custom-variant`).

### UI: shadcn/ui
- Configured in `components.json`: style `base-nova` (built on **Base UI** `@base-ui/react`, not Radix), base color `neutral`, icons `lucide-react`, RSC on.
- Add components with `npx shadcn@latest add <name>`; they go in `src/components/ui/`. Installed so far: `button`.
- `cn()` lives in `src/lib/utils.js` (re-exported from the `cn` package).
- Use existing `ui/` components and theme tokens (`bg-background`, `text-foreground`, `bg-primary`, …) before writing custom styles or hard-coded colors.

### Auth: Better Auth + MongoDB
- Server config: `src/lib/auth.ts`. It uses `betterAuth` with `mongodbAdapter` from `@better-auth/mongo-adapter` and the official `mongodb` driver. Collections (`user`, `session`, `account`, `verification`) are created by Better Auth in the database named in `MONGODB_URI`.
- API route: `src/app/api/auth/[...all]/route.ts` (`toNextJsHandler(auth)` → GET/POST).
- Client: `src/lib/auth-client.ts` exports `authClient` (no `baseURL`, because the app is same-origin) and destructures `signIn`, `signUp`, `signOut`, `useSession` from it. Only use these in Client Components (`"use client"`).
- Server-side session check: `await auth.api.getSession({ headers: await headers() })` with `headers` from `next/headers`.
- Enabled sign-in methods: **email/password** (`emailAndPassword.enabled`) and **Google** (`socialProviders.google`, env `GOOGLE_CLIENT_ID` / `GOOGLE_SECRET`). The Google redirect URI is `<BETTER_AUTH_URL>/api/auth/callback/google`. The client calls `signIn.social({ provider: "google" })`.
- Auth pages: `src/app/(auth)/login` and `src/app/(auth)/register` (no navbar). Their pieces are in `src/components/auth/`. Forms read values with `Object.fromEntries(new FormData(form).entries())`.
- **User roles**: `user.additionalFields.role` (string, default `"customer"`, `input: false`). Every new user gets `customer`, and clients can't set or change the role through sign-up or update-user. Change a role only from trusted server code (e.g. an admin action that writes the `user` collection directly). Read it as `session.user.role`. The client has `inferAdditionalFields<typeof auth>()`, so `role` is typed there too.
- Protect role-restricted pages and actions on the server by checking `session.user.role`. Never trust a role sent from the client.
- Server helpers: `src/lib/session.js` has `getSession()` (cached per request) and `requireUser()` (redirects to `/login`). `src/lib/db.js` exports the shared MongoDB `client` / `db`, which Better Auth also uses. The database name comes from `MONGODB_URI` (`estate-zone`).

### Dashboard (`src/app/dashboard`)
- shadcn `sidebar` layout. The sidebar frame (`AppSidebar`) renders outside Suspense. Only the role-based parts (`SidebarNav`, `SidebarUser`) stream inside `<Suspense>`, which avoids hydration mismatches with the mobile sheet.
- Role-based: `DashboardContent` renders `AdminOverview` (real counts from MongoDB) or `CustomerOverview`. Sidebar links per role are in `components/dashboard/sidebar/navItems.js` (`soon: true` = not built yet).
- Profile lives at `/dashboard/profile`. `RoleSection` changes with the role.
- Under `cacheComponents`, anything reading `headers()`/session must sit inside `<Suspense>`, and Suspense fallbacks must not use `Math.random()` (shadcn `SidebarMenuSkeleton` does, so don't use it as a fallback).
- The whole site uses the `dark` theme (set on `<html>`), with gold `--primary`.

### Properties (`src/app/(main)/properties`)
- Data lives in the MongoDB `properties` collection (shared with estate-server). Query helpers and the document shape are in `src/lib/properties.js`: `title`, `price` (number, BDT), `purpose` (`sale`/`rent`), `category`, `location.{city,area}`, `bedrooms`, `bathrooms`, `size` (sqft), `images[]`, `featured`, `createdAt`.
- Filters live in the URL (`?q=&purpose=&category=&city=&minPrice=&maxPrice=&beds=&sort=&page=`). `readFilters()` validates them, and `propertiesUrl()` (`components/properties/propertiesUrl.js`) builds links. Sidebar options (categories, cities, price range) come from the database.
- The hero is static. `Listings` streams inside `<Suspense>`, awaits `searchParams`, then calls `await connection()` before database reads. Because `partialPrefetching` is on, the MongoDB driver's `new Date()` would otherwise raise "unstable value while prerendering".
- Empty database → `EmptyListings`. Filters with no results → `NoMatches`. Property images use `next/image` with `unoptimized`, so any host works.
- Details page: `/properties/[id]` (`components/property-details/`). `getPropertyById` is wrapped in React `cache`, so `generateMetadata` and the page share one query. An unknown id renders `[id]/not-found.js`. The page includes a gallery with a full-screen viewer, key facts, amenities, an info table, a Google map embed, a sticky `BookingPanel`, similar homes, and a bottom bar on mobile.
- Bookings: the `bookings` collection, with logic in `src/lib/bookings.js` (validation, one pending request per user/property/type). Types are `visit`, `buy` (sale only) and `rent` (rent only). Visit time slots are in `src/lib/bookingOptions.js`, which is client-safe.
- API routes: `GET /api/properties` (same filters as the page), `GET /api/properties/[id]`, `POST /api/bookings` (signed in, else 401) and `GET /api/bookings` (the user's own requests).
- Sign-in pages honor `?redirect=/path` (`src/lib/redirectPath.js`, same-site paths only).
- Sample data: run `npm run seed` in estate-server (`data/sampleProperties.js`). Samples have `sample: true` and are replaced on each run.
- Other site pages: `/about`, `/contact` (contact form → `contactMessages` collection), the footer newsletter (→ `newsletter` collection), and `app/not-found.js`.

### Page transitions
- These use React `<ViewTransition>` (no library) through `components/motion/PageTransition.jsx`. It is rendered by `template.js` files in `(main)`, `(main)/properties`, `(auth)`, `dashboard`, `dashboard/properties` and `dashboard/bookings`. A template mounts again on each navigation, which is why the animation lives in templates and not in layouts. For a new nested folder whose sub-pages should animate, add the same `template.js`.
- The CSS is in `globals.css` (`.page-exit` / `.page-enter`; root snapshot not animated). The navbar (`site-header`) and dashboard top bar (`dashboard-header`) have a `viewTransitionName`, so they stay still on top. Search-param changes and browser Back/Forward don't animate.

### Homepage (`src/app/(main)/page.js`, `components/home/`)
- Sections in order: `Hero` (with `HomeSearch` → `/properties?purpose=&q=&category=`), `CategorySection`, `FeaturedSection`, `StatsSection`, `WhySection`, `CitiesSection`, `HowItWorks`, `Testimonials`, `HomeCTA`.
- Database sections (category, featured, stats, cities) are async and call `await connection()`. Each one streams inside its own `<Suspense>` with `SectionSkeleton`, and returns `null` when the database is empty. Their data comes from `src/lib/home.js`.
- Fixed text (headline words, features, steps, **sample reviews to replace**) lives in `components/home/homeData.js`.
- Animations: `Reveal`/`CountUp`/`SpotlightCard` in `components/motion/`, plus CSS keyframes in `globals.css` (`rise`, `marquee-reverse`, `ping-slow`, …). All of them respect `motion-reduce`.

### Admin dashboard
- Guards in `src/lib/session.js`: `requireAdmin()` (pages; redirects non-admins to `/dashboard`) and `getAdmin()` (server actions; returns null if not admin). Every admin action checks again on the server.
- Admin reads are in `src/lib/admin.js`. Mutations are server actions in `src/lib/actions/`: `adminUsers` (`setUserRole`; an admin can't change their own role), `adminProperties` (create/update/delete; delete cancels open bookings), `adminBookings` (`reviewBooking` approve/reject pending only), `adminMessages`, `payments`.
- Property form: `components/dashboard/admin/properties/PropertyForm.jsx` → `parsePropertyForm()` in `src/lib/propertyForm.js` (validation). Images are links, one per line (no upload yet). Options are in `src/lib/propertyOptions.js`.
- Pages: `/dashboard/users`, `/dashboard/properties` (+ `/new`, `/[id]/edit`), `/dashboard/bookings` (admin table or customer cards, chosen by role), `/dashboard/messages` (contact messages + newsletter).
- Booking flow: `pending` → admin approves → `approved` → customer pays at `/dashboard/bookings/[id]/pay` → `paid`. Visits stop at `approved`. Approving buy/rent stores `amount` from `paymentAmount()` (rent = 1 month, buy = 10%).
- Payment is a demo: no card/wallet details are collected. It writes a `transactionId` and a row in the `payments` collection (used for the revenue stat).
- Bookings and payments store `user: {id, name, email}` and `property: {id, title, …}` snapshots.
- `SidebarInset` has `min-w-0` so wide tables scroll inside their card.

### Environment variables (`.env`, gitignored)
- `MONGODB_URI`: MongoDB connection string. Include the database name.
- `BETTER_AUTH_SECRET`: Better Auth signing secret.
- `BETTER_AUTH_URL`: app base URL (e.g. `http://localhost:3000`). Only server code can read it. A client-side value would need a `NEXT_PUBLIC_` prefix.
- Never commit `.env` or print secret values.

### Conventions
- Pages and layouts are Server Components by default. Add `"use client"` only for interactivity or hooks like `useSession`.
- Keep shared server logic in `src/lib/`, reusable components in `src/components/`, and shadcn primitives in `src/components/ui/`.
- Scripts: `npm run dev`, `npm run build`, `npm run lint`.
