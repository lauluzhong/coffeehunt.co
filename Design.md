# CoffeeHunt Design Reference

This document serves as the persistent reference for the CoffeeHunt visual system, updated for v1.1.1.

## Aesthetic Direction

The design blends minimalist, premium aesthetics with an editorial, magazine-like structure. Key inspirations are high-end digital publications (like the Akihiko/Palmer references).

- **High Contrast**: Deep blacks and off-whites ensure strong legibility and "pop".
- **Structured Grid**: Visible, thin divider lines (`border-strong` and `section-divider`) create a clear, architectural layout.
- **Editorial Typography**: Heavy, tight-tracking headlines (`font-extrabold`, `tracking-tight`) paired with relaxed, loose reading copy.
- **Warm Touches**: A radial gradient glow (`hero-glow`) and warm accent colors prevent the dark mode from feeling clinical. 

## Theming (Light / Dark Mode)

The site uses CSS variables defined in `src/app/globals.css` and referenced in `tailwind.config.ts`. The theme is controlled by a `dark` or `light` class on the `<html>` element.

### Dark Theme (Default)
- **Background**: `#0B0B0B` (pitch black)
- **Cards**: `#141414` (very dark gray)
- **Accents**: Warm beige/gold (`#D4C5A9`)
- **Text**: Off-white for primary, warm gray for secondary.
- **Feel**: Late-night browsing, premium automotive/tech.

### Light Theme
- **Background**: `#F5F2ED` (warm off-white/bone)
- **Cards**: `#EDEAE4` (slightly cooler, contrasting off-white)
- **Accents**: Muted brown (`#8B7355`)
- **Text**: Soft blacks and warm grays.
- **Feel**: Sunday morning newspaper, tactile, inviting.

## Typography

- **Font Family**: Inter (sans-serif)
- **Headings**: `font-extrabold`, `tracking-tight` (e.g., Homepage hero is `text-8xl`).
- **Body**: `leading-relaxed` or `leading-loose`.
- **Labels (Eyebrows)**: `text-xs tracking-widest uppercase font-bold text-accent-muted`.

## Structural Elements

- **Borders**: We rely heavily on `var(--border)` (subtle) and `var(--border-strong)` (visible) to demarcate sections, creating the "editorial" layout.
- **Cards**: All cards have a subtle 1px border. Hovering (`card-hover`) lifts them slightly (`translate-y-1`) and adds a drop shadow.
- **Glow**: The homepage uses `.hero-glow` — a subtle 400px radial gradient that sits behind the text to give warmth to the dark background.

## Layout & Ads Strategy

- **Desktop**: Maximum content width of `1280px` (`max-w-content`). 
- **Mobile Navigation**: Sticky bottom bar (`MobileBottomNav`) frees up top screen space.
- **Ads**: 
  - **Landing Pages** (Home, Categories, Guides): **NO ADS**. Clean, conversion-focused browsing experience. 
  - **Detail Pages** (Product, Blog Post): Ads exist in the right-hand `<Sidebar />` on desktop, and as inline `<AdSlot />` components on mobile.

## Component System Overview

- `ThemeProvider.tsx` / `ThemeToggle.tsx`: Manages the CSS `dark`/`light` class and `localStorage` persistence.
- `ProductCard.tsx`: Dual layout (vertical map for desktop, horizontal compact for mobile). Uses `group` utility for synced hover states.
- `CategoryCard.tsx`: Large, padded navigation blocks on the homepage.
- `AffiliateButton.tsx`: The primary CTA. Uses the `var(--accent)` color heavily.
- `SectionHeading.tsx`: Standardized `<h2>` with optional subtitle, used across all listing pages.
