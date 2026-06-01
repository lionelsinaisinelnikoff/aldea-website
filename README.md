# Aldea — The Modern Village for Raising Children

**A private, secure, child-centric community platform that makes “It takes a village to raise a child” a reality.**

Aldea connects parents, extended family circles, and educators in a warm, joyful, and trustworthy digital village. The website you are looking at is the complete, production-ready marketing site for the Aldea platform.

This project was built from the **Joyful Modernism** design system (exported from Google AI Studio / Stitch) and follows the exact hybrid B2B2C SaaS strategy defined in the `MilkyChat_Business_Model_Recommendation_v1.docx`.

## ✨ What’s Included

- **Homepage** — Dual-audience hero (parents + centers), value props, emotional testimonials, strong CTAs
- **For Parents** — Clear Free vs Plus vs Premium differentiation + privacy promise
- **For Centers & Educators** — B2B value, mock educator dashboard, pilot program messaging
- **Features** — Scannable categorized overview with Free / Premium / B2B badges
- **Pricing** — 100% faithful to the business model document:
  - Parents: Free (always) | Plus ($6.99/mo) | Premium ($12.99/mo) with annual toggle
  - B2B: Starter / Growth / Premium-Chain / Enterprise with per-child calculator
- **About / Our Story** — Warm founder narrative + Joyful Modernism values
- **Sign-up & Demo flows** — Fully interactive modals (parent free join + center demo request)
- **Privacy & Terms** — Strong trust-first legal pages
- **Design System** — Exact colors, typography (Literata + Be Vietnam Pro), organic shapes, premium buttons, and spacing from the source design tokens

**Tech Stack:** Next.js 15 (App Router) • TypeScript • Tailwind • Framer Motion • Sonner • React Hook Form + Zod • shadcn-style components

Fully responsive, accessible, SEO-optimized, fast.

## 🚀 Quick Start

```bash
# 1. Install
npm install

# 2. Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📦 Production Build

```bash
npm run build
npm run start
```

## 🎨 Design System Fidelity

The entire site uses the **Joyful Modernism** language:

- Primary: Terracotta (`#9d3e20` / `#D66847`)
- Secondary: Sage (`#516447` / `#7C9070`)
- Surfaces: Cream `#f5fbf9`, Soft Cream `#F9F5F0`, Deep Moss `#3E4A3D`
- Typography: Literata (serif headlines) + Be Vietnam Pro (sans body)
- Shapes: Generous rounded-2xl / pill buttons, organic blobs
- Feeling: Warm, premium, safe, celebratory — never juvenile or cold

All tokens are defined in `app/globals.css` and match the original AI Studio export + DESIGN.md.

## 📄 Business Model Alignment

This website implements the hybrid B2B2C model exactly:

- **Parents** → Freemium (Free core always free for network effects + high-margin Premium upsells)
- **Centers** → Primary revenue engine (Starter → Enterprise tiers)
- Clear differentiation between Free / Plus / Premium experiences
- Strong privacy & trust signals throughout
- Pilot focus on UAE / GCC premium international schools (as recommended)

## 🚢 Deployment (Vercel)

The easiest and recommended way:

1. Push this repo to GitHub
2. Import the repository on [Vercel](https://vercel.com)
3. Deploy (zero config required)

Or via CLI:

```bash
npm i -g vercel
vercel
```

## 📁 Project Structure

```
app/
  layout.tsx          # Fonts, metadata, Toaster
  page.tsx            # Homepage
  pricing/page.tsx    # Full faithful pricing (most important page)
  for-parents/
  for-centers/
  features/
  about/
  privacy/
  terms/
components/
  Navbar.tsx
  Footer.tsx
  Modal.tsx
  SignUpModals.tsx    # Parent join + Center demo flows
  PricingCard.tsx
  TrustBar.tsx
lib/
  utils.ts            # cn() helper
  types.ts
```

## 🔐 Environment

No secrets required for the marketing site. All forms are demo (toast success + simulated latency).

## 📝 Notes for Future Development

- The internal Aldea app (timeline, village, insights, educator dashboard) exists as a separate prototype in the original AI Studio export (`aldea_Design/`).
- This marketing site is intentionally decoupled and production-hardened.
- When the real app is ready, the “Log in” and “Start free” buttons should deep-link into the authenticated experience.

## ❤️ Built With Love

For every parent who has ever felt the distance.  
For every educator who shows up with their whole heart.  
For every grandparent watching from another continent.

**It takes a village. Now it has a home.**

---

**Repository:** https://github.com/lionelsinaisinelnikoff/aldea-website  
**Live:** (deployed URL will be added after Vercel deployment)
