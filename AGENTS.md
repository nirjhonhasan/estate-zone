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

### Environment variables (`.env`, gitignored)
- `MONGODB_URI`: MongoDB connection string. Include the database name.
- `BETTER_AUTH_SECRET`: Better Auth signing secret.
- `BETTER_AUTH_URL`: app base URL (e.g. `http://localhost:3000`). Only server code can read it. A client-side value would need a `NEXT_PUBLIC_` prefix.
- Never commit `.env` or print secret values.

### Conventions
- Pages and layouts are Server Components by default. Add `"use client"` only for interactivity or hooks like `useSession`.
- Keep shared server logic in `src/lib/`, reusable components in `src/components/`, and shadcn primitives in `src/components/ui/`.
- Scripts: `npm run dev`, `npm run build`, `npm run lint`.
