# 🔥 Forge — A Crowdfunding Platform

A full-stack MERN crowdfunding platform where creators launch campaigns and supporters back them with credits — built with role-based dashboards, an escrow-style contribution system, and Stripe-powered credit purchases.

**Live Site:** https://crwdfunding-client.vercel.app
**Client Repo:** https://github.com/sahidul-dev-47/crwdfunding-client
**Server Repo:** https://github.com/sahidul-dev-47/[YOUR-SERVER-REPO-NAME]

**Admin Email:** `[YOUR-ADMIN-EMAIL]`
**Admin Password:** `[YOUR-ADMIN-PASSWORD]`

---

## ✨ Features

- 🔐 **Secure authentication** — email/password and Google sign-in via Better Auth, with JWT-based authorization on every private backend route (JWKS-verified, no shared secrets)
- 🧑‍🤝‍🧑 **Three role-based dashboards** — Supporter, Creator, and Admin, each with its own navigation, stats, and permissions
- 💳 **Credit-based contribution system** — pledges are held in escrow and only added to a campaign's raised total once the creator approves them; declined pledges refund automatically
- 💰 **Stripe-powered credit purchases** — four fixed credit packages, real payment intents, and full purchase history
- 🏦 **Withdrawal system** — creators cash out raised credits (20 credits = $1) once they clear the minimum threshold, with admin-side payout approval
- 🛡️ **Campaign moderation** — admin approval workflow for new campaigns, plus a supporter-facing report system for suspicious campaigns
- 🔔 **Real-time-style notifications** — a floating notification bell that closes on outside click, covering approvals, rejections, and payouts
- 🖼️ **imgBB image uploads** — used for campaign covers and profile pictures
- 📱 **Fully responsive** — mobile, tablet, and desktop, including every dashboard view
- 🔍 **Search & filter** — campaigns filterable by category and funding goal
- 📄 **Paginated contribution history** for supporters

## 🛠️ Tech Stack

**Frontend:** Next.js 16 (App Router), Tailwind CSS v4, Better Auth, Swiper, Stripe.js
**Backend:** Node.js, Express, MongoDB (native driver), JWT (JWKS verification via `jose`), Stripe
**Auth:** Better Auth (email/password + Google OAuth) issuing JWTs the Express backend verifies independently — no shared secrets between services
**Deployment:** Vercel (both client and server)

## 🏗️ Architecture Highlight

Instead of a single monolithic auth system, this project splits concerns cleanly:

- **Better Auth** (running inside the Next.js app) owns real authentication — password hashing, Google OAuth, sessions.
- The **Express API** never touches credentials. It verifies incoming requests by checking a JWT's signature against Better Auth's public JWKS endpoint, entirely stateless and decoupled.
- The session persists via an httpOnly cookie, so reloading a private route never logs the user out — a specific requirement of the original spec that shaped this whole auth design.

## 🚀 Running Locally

```bash
# Backend
git clone https://github.com/sahidul-dev-47/[YOUR-SERVER-REPO-NAME]
cd [server-folder] && npm install
cp .env.example .env   # fill in your values
npm run dev

# Frontend
git clone https://github.com/sahidul-dev-47/crwdfunding-client
cd crwdfunding-client && npm install
cp .env.local.example .env.local   # fill in your values
npm run dev
```

Full environment variable documentation is in each repo's own README.

## 👤 Author

**Sahidul Islam**
[GitHub](https://github.com/sahidul-dev-47) · [LinkedIn](https://www.linkedin.com/in/sahidul-islam-/)

---

*Built as a MERN stack job assessment project.*
