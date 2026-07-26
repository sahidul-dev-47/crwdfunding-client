# Forge — Crowdfunding Platform (Client)

Frontend for the Crowdfunding Platform job assessment. Built with **Next.js 16 (App Router), Tailwind CSS v4, and JavaScript** — authentication is handled entirely by **Better Auth** (email/password + Google), and all app data (campaigns, contributions, credits, withdrawals) is served by the separate Express/MongoDB backend.

## Design system — "Foundry"

Crowdfunding framed as a workshop: creators post a spec, supporters back it with credits, and the campaign gets forged into something real.

- **Color:** Fog Paper `#EEF1EC` (background), Ink `#17191B` (dark sections/text), Ember `#E85D2C` (primary actions), Ledger Green `#2F6F4E` (funded/success), Brass `#B08D57` (numbers, data)
- **Type:** Bricolage Grotesque (display), IBM Plex Sans (body), IBM Plex Mono (credits, dates, stats) — all self-hosted via `@fontsource`, no external font CDN
- **Signature element:** `components/ui/Gauge.js` — a pressure-gauge-style funding indicator (tick marks + a brass marker at the fill line) used everywhere funding progress is shown, instead of a generic rounded progress bar

## Tech stack
- Next.js 16 (App Router) + Tailwind CSS v4
- Better Auth (email/password, Google OAuth, JWT plugin for backend authorization)
- Swiper (hero carousel, testimonials)
- Stripe (`@stripe/react-stripe-js`) for credit purchases
- imgBB for campaign cover images and profile pictures
- lucide-react for icons

## Setup

```bash
npm install
cp .env.local.example .env.local   # then fill in real values
npm run dev
```

### Environment variables (see `.env.local.example`)

| Variable | Purpose |
|---|---|
| `BETTER_AUTH_URL` / `NEXT_PUBLIC_BETTER_AUTH_URL` | This app's own URL. Must match the backend's `BETTER_AUTH_URL` exactly. |
| `BETTER_AUTH_SECRET` | Generate with `npx @better-auth/cli secret` |
| `MONGODB_URI` / `DB_NAME` | Better Auth's own database for users/sessions/accounts (can be the same cluster as the backend) |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | From Google Cloud Console → OAuth 2.0 Client IDs. Authorized redirect URI: `<BETTER_AUTH_URL>/api/auth/callback/google` |
| `NEXT_PUBLIC_SERVER_URL` | The Express backend URL |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe's public key (safe to expose) |
| `NEXT_PUBLIC_IMGBB_API_KEY` | From api.imgbb.com |
| `NEXT_PUBLIC_CLIENT_GITHUB_URL` | Powers the navbar's "Join as Developer" link |
| `NEXT_PUBLIC_SOCIAL_*` | Footer social links |

## Auth flow in one paragraph

Better Auth manages real authentication (password hashing, Google OAuth, sessions via an httpOnly cookie) — the Express backend never sees any of that. When the app needs to call the backend, `lib/api.js` asks Better Auth for a short-lived JWT (`/api/auth/token`, authorized by the session cookie) and sends it as `Authorization: Bearer <token>`. The backend verifies that JWT against Better Auth's public JWKS — no shared secret. Because the session cookie is what persists (not anything in localStorage), reloading a private route never logs you out.

After email/password registration, or after a Google sign-in redirect (`/onboarding`), the app calls the backend's `POST /users` once to create the app profile (role + starting credits). This only ever happens once per account — the backend enforces that.

## Project structure

```
app/
  (site)/              — public pages: home, login, register, onboarding, explore, campaign details
  dashboard/            — role-gated dashboard: shared shell + per-role pages
  api/auth/[...all]/    — Better Auth's route handler
components/
  ui/                   — Button, Card, Field, Modal, Table, Pagination, Gauge, Toast, ImageUpload…
  layout/                — Navbar, Footer, NotificationBell
  home/                  — homepage sections
  campaign/              — CampaignCard, ContributionForm, ReportCampaignButton
  dashboard/             — sidebar, topbar, StatCard, CheckoutForm
lib/                     — auth.js (server), auth-client.js, api.js, stripe.js, imgbb.js, utils.js
hooks/useAuth.js         — global session + app-profile context
```

## Deploying to Vercel

Next.js deploys to Vercel natively — no wrapper needed (unlike the Express backend).

1. Push to GitHub, then [vercel.com/new](https://vercel.com/new) → import the repo.
2. Add every variable from `.env.local.example` under **Environment Variables** (use your production URLs — not `localhost`).
3. In Google Cloud Console, add `https://<your-vercel-domain>/api/auth/callback/google` as an authorized redirect URI.
4. Deploy. Then go back to the **Express backend's** `.env` and set `BETTER_AUTH_URL` to this same production URL — the two must match exactly or token verification fails.

## Requirements checklist

| Requirement | Where |
|---|---|
| Hero carousel (3 slides), animation | `components/home/Hero.js` (Swiper) |
| Top 6 funded campaigns | `components/home/TopFunded.js` |
| Testimonials (static, slider) | `components/home/Testimonials.js` |
| 3+ extra homepage sections | How It Works, Explore by Category, Platform Impact |
| Register: form + Google, role select, credit grant | `app/(site)/register/page.js`, `app/(site)/onboarding/page.js` |
| Login: email/password + Google | `app/(site)/login/page.js` |
| Reload doesn't log out on private routes | httpOnly session cookie (see Auth flow above) |
| Explore Campaigns, search/filter | `app/(site)/explore/page.js` |
| Campaign details + contribution | `app/(site)/campaigns/[id]/page.js` |
| Report campaign | `components/campaign/ReportCampaignButton.js` |
| Role-based dashboard nav | `components/dashboard/DashboardSidebar.js` |
| Supporter: home/contributions/purchase/history | `app/dashboard/{supporter-home,my-contributions,purchase-credit,payment-history}` |
| Creator: home/review/add/manage/withdraw/history | `app/dashboard/{creator-home,contributions-review,add-campaign,my-campaigns,withdrawals,payment-history}` |
| Admin: home/approvals/withdrawals/users/campaigns/reports | `app/dashboard/{admin-home,campaign-approvals,withdrawal-requests,manage-users,manage-campaigns,reports}` |
| Stripe credit purchase (4 packages) | `app/dashboard/purchase-credit/page.js` |
| Notification bell, floating popup, closes on outside click | `components/layout/NotificationBell.js` |
| My Contributions pagination | `app/dashboard/my-contributions/page.js` |
| imgBB image upload (registration + add campaign) | `components/ui/ImageUpload.js` |
| Fully responsive incl. dashboard | Tailwind breakpoints throughout; sidebar collapses to a drawer on mobile |
