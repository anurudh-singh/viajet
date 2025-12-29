# Charter Fleet Page

## Overview
A dedicated, SEO-optimized page for the private jet charter fleet with minimal client-side JavaScript usage.

## Architecture

### Server Components (No "use client")
- `page.tsx` - Main page component (Server)
- `charter-hero.tsx` - Hero section (Server)
- `charter-features.tsx` - Features section (Server)

### Client Components (Minimal)
- `charter-fleet-client.tsx` - Fleet filtering and quote modal (Client)
- `charter-cta.tsx` - CTA with quote modal (Client)

## SEO Optimizations

### 1. **Metadata**
- Complete SEO metadata in `page.tsx`
- Open Graph tags for social sharing
- Twitter Card configuration
- Canonical URLs
- Rich keywords

### 2. **Structured Data**
- JSON-LD schema for Service
- Product schema for each aircraft
- Located in `/lib/schemas.ts`

### 3. **Semantic HTML**
- `<article>` tags for aircraft
- `itemScope` and `itemType` attributes
- Proper heading hierarchy
- Alt text for all images

### 4. **Performance**
- Server-side rendering for static content
- Next.js Image optimization
- Minimal JavaScript bundle
- GPU-accelerated animations

## Component Structure

```
/app/charter/
  └── page.tsx (Server Component)

/components/charter/
  ├── charter-hero.tsx (Server)
  ├── charter-fleet-client.tsx (Client - filtering only)
  ├── charter-features.tsx (Server)
  └── charter-cta.tsx (Client - modal only)
```

## Features

### Hero Section
- Full-screen immersive hero
- Animated CTAs
- Trajan Pro font for headlines
- Scroll indicator

### Fleet Section
- Category filtering (client-side)
- Responsive grid/list layout
- Desktop & mobile optimized
- Floor plan viewing
- Request quote integration

### Features Section
- 4 key benefits
- Icon-based cards
- Hover effects
- Server-rendered for SEO

### CTA Section
- Clear call-to-action
- Phone & quote options
- Trust indicators
- 24/7 messaging

## Styling Philosophy
- Ultra-refined spacing
- Trajan Pro for all main headings
- Amber accent color (#F59E0B)
- Slate-950 base (#020617)
- Subtle gradients and glows
- Professional hover states

## Navigation Integration
All navigation links updated to point to `/charter` instead of `/#fleet`

## Future Enhancements
- Connect to CMS/database for aircraft data
- Add search functionality
- Aircraft comparison tool
- Virtual tours
- Availability calendar
