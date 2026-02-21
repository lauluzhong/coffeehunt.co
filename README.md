# ☕ CoffeeHunt

**Your guide to finding the perfect coffee setup.**

CoffeeHunt is a Next.js 14 static site for discovering, comparing, and reviewing espresso machines and grinders. Built with a dark, Japanese-inspired minimalist aesthetic.

---

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **Content**: MDX + JSON data files
- **Rendering**: Static Site Generation (SSG)
- **Font**: Inter (Google Fonts)

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

The site will be available at [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

---

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Vercel will auto-detect Next.js and configure the build
4. Click "Deploy"

The site will be live at your Vercel URL. To connect your domain `coffeehunt.co`:

1. Go to your Vercel project → Settings → Domains
2. Add `coffeehunt.co`
3. Update your domain's DNS records as instructed by Vercel

---

## Project Structure

```
├── content/
│   └── blog/             # MDX blog posts (guides & comparisons)
├── data/
│   ├── products.json     # Product data (10 seed products)
│   ├── config.json       # Site config & price buckets
│   └── affiliate.json    # Affiliate link placeholders
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── page.tsx          # Homepage
│   │   ├── trending/         # /trending
│   │   ├── best-under/[max]/ # /best-under/800, /2000, /4000
│   │   ├── espresso-machines/# /espresso-machines
│   │   ├── grinders/         # /grinders
│   │   ├── p/[slug]/         # /p/breville-barista-express
│   │   ├── blog/[slug]/      # /blog/grinder-buying-guide
│   │   ├── comparisons/      # /comparisons
│   │   ├── buying-guides/    # /buying-guides
│   │   ├── sitemap.ts        # Dynamic sitemap
│   │   └── robots.ts         # robots.txt
│   ├── components/
│   │   ├── layout/       # Header, Footer, Sidebar, MobileBottomNav
│   │   └── ui/           # ProductCard, AdSlot, Accordion, etc.
│   └── lib/              # Utilities (products, trending, content, types)
└── tailwind.config.ts
```

---

## Where AdSense Will Plug In

The `<AdSlot />` component (`src/components/ui/AdSlot.tsx`) is used throughout the site:

- **Desktop sidebar**: Sticky ad in the right column
- **Mobile inline**: Between content sections on the homepage
- **Banner**: Available as a variant for page-level ads

To integrate AdSense:

1. Replace the placeholder content inside `<AdSlot />` with your AdSense `<ins>` tag
2. Add the AdSense script to `src/app/layout.tsx` `<head>`

---

## Where Clawdbot Will Write Content

Clawdbot (automated content system) should target:

| Content Type | Location | Format |
|---|---|---|
| Products | `data/products.json` | Append to JSON array |
| Blog posts | `content/blog/*.mdx` | New MDX file with frontmatter |
| Affiliate links | `data/affiliate.json` | Update URL for product slug |

### MDX Frontmatter Schema

```yaml
---
title: "Post Title"
description: "Brief description"
date: "YYYY-MM-DD"
category: "guide" | "comparison"
readTime: "X min read"
---
```

### Product JSON Schema

```json
{
  "slug": "product-slug",
  "name": "Product Name",
  "category": "espresso-machines" | "grinders",
  "brand": "Brand",
  "price_estimate_rm": 1999,
  "rating": 4.5,
  "review_count_estimate": 5000,
  "image": "/images/products/product-slug.jpg",
  "short_description": "Description...",
  "specs": { "Key": "Value" },
  "features": ["Feature 1", "Feature 2"]
}
```

---

## Trending Score Algorithm

```
score = (rating × 2) + ln(review_count_estimate) + (100000 / price_estimate_rm)
```

Products on the `/trending` page are auto-sorted by this score.

---

## License

Private. All rights reserved.
