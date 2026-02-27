# 🌍 Joanne Adventures

> Cinematic travel vlog landing page — built with React 18 + TypeScript + Vite + Tailwind CSS

![Joanne Adventures](https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=1200&q=80)

## ✨ Features

- **3-slide hero carousel** — 450ms crossfade, 4.5s auto-play, click-to-pause, arrows & dot nav
- **Sticky navbar** — transparent → frosted glass on scroll, mobile hamburger menu
- **Stats bar** — animated counters triggered on scroll via IntersectionObserver
- **Vlogs grid** — 6 cards with hover lift, play overlay, lazy-loaded Unsplash images
- **Meet Joanne** — diagonal clip-path split section with floating badge
- **Testimonials** — 4-column fan wall with star ratings
- **Membership tiers** — Explorer / Adventurer / Pioneer with PayPal & Stripe badges
- **Newsletter** — animated input with submission success state
- **WhatsApp widget** — fixed bottom-right, +254799644100, CSS pulse ring
- **Grain overlay** — cinematic film texture at 3.5% opacity
- **Full SEO** — Open Graph + Twitter Card meta tags

## 🛠 Tech Stack

| Tool | Version |
|------|---------|
| React | 18.3 |
| TypeScript | 5.5 |
| Vite | 5.4 |
| Tailwind CSS | 3.4 |
| Lucide React | 0.263 |

## 🚀 Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 📦 Build for Production

```bash
npm run build
npm run preview
```

## ☁️ Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

## 📁 Project Structure

```
joanne-adventures/
├── public/
│   └── favicon.svg
├── src/
│   ├── App.tsx          ← Main landing page component
│   ├── main.tsx         ← React entry point
│   └── index.css        ← Tailwind directives + global styles
├── index.html           ← HTML shell with SEO meta tags
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── vercel.json          ← Vercel deployment config
└── package.json
```

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `bg` | `#0d0c0a` | Page background |
| `surface` | `#1a1814` | Cards, sections |
| `primary` | `#c8843a` | Terracotta accent |
| `secondary` | `#4a7c59` | Forest green |
| `ivory` | `#f5f0e8` | Primary text |
| `muted` | `#9a9080` | Secondary text |
| `highlight` | `#e8c87a` | Gold highlights |

**Fonts:** Playfair Display (headings) · DM Sans (body) · Cormorant Garamond (accents)

## 📞 Contact / WhatsApp

Developer WhatsApp: [+254 799 644 100](https://wa.me/254799644100)

---

© 2025 Joanne Adventures · All rights reserved
