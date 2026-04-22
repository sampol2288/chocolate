# THÉOBROMA — Chocolate Storytelling & E-Commerce Platform

## Problem Statement
Build a luxury chocolate storytelling and e-commerce website with 3D interactive elements.

## Architecture
- **Frontend**: React 19 (CRA + CRACO), Tailwind CSS, Three.js (vanilla), framer-motion, lenis
- **Backend**: FastAPI + Motor (async MongoDB)
- **Database**: MongoDB — `test_database`
- **Routing**: React Router v7 with 6 pages

## User Personas
- **Chocolate Connoisseurs** — Seeking premium single-origin experiences
- **Gift Buyers** — Looking for luxury gift boxes and collections
- **Curious Explorers** — Interested in the history and craft of chocolate
- **Food Enthusiasts** — Ages 18–55, premium experience seekers

## Core Requirements (Static)
- [x] 3D interactive hero scene (Three.js floating chocolate shapes + gold particles)
- [x] Immersive scroll-based story narrative (4 chapters: Origins → Harvest → Transformation → Craft)
- [x] Full product catalog (8 products: bars, truffles, gift boxes, custom)
- [x] Interactive 3D product viewer (drag to rotate, per-category shapes)
- [x] Shopping cart with localStorage persistence
- [x] Cart drawer (shadcn Sheet)
- [x] Mock checkout with order confirmation
- [x] Dark luxury theme (#0F0B0A background, #D4AF37 gold accents)
- [x] Cormorant Garamond + Outfit typography
- [x] framer-motion page transitions and scroll animations
- [x] lenis smooth scrolling
- [x] Fully responsive design

## What's Been Implemented

### Backend (2026-04-22)
- `GET /api/products` — list all products (optional `?category=` and `?featured=` filters)
- `GET /api/products/{id}` — single product detail
- `GET /api/categories` — distinct product categories
- `POST /api/orders` — mock order creation (stores to DB)
- Startup seeding of 8 chocolate products

### Frontend (2026-04-22)
- **Home** — Full-height 3D hero, story teaser, featured products (3), artisan process steps, quote
- **Our Story** — 4-chapter cacao journey narrative with scroll-triggered animations
- **Shop** — Product grid with category filters (All/Bars/Truffles/Gift Boxes/Custom)
- **Product Detail** — Photo/3D toggle viewer, quantity selector, add to cart, related products
- **Cart Page** — Cart items, order summary, delivery form, mock checkout
- **About** — Brand story, values (3), bento grid layout
- **Navigation** — Sticky with scroll-blur, cart badge counter
- **Cart Drawer** — Shadcn Sheet, qty controls, remove items, total, checkout link
- **Footer** — Brand info, links, copyright

## Products (8 total)
| ID | Name | Category | Price |
|----|------|----------|-------|
| prod-001 | Dark Obsidian | bars | $18 |
| prod-002 | Gold Truffle Collection | truffles | $42 |
| prod-003 | Cacao Ceremony Box | gift_boxes | $78 |
| prod-004 | Salted Caramel Dreams | bars | $16 |
| prod-005 | White Velvet Pralines | truffles | $28 |
| prod-006 | The Heritage Collection | gift_boxes | $65 |
| prod-007 | Artisan Bark | bars | $22 |
| prod-008 | Custom Creation | custom | $35 |

## Prioritized Backlog

### P0 — Critical (not yet done)
- None (all core features complete)

### P1 — Important Enhancements
- Product search / keyword filtering on shop page
- Wishlist / favourites functionality
- Product reviews & ratings (user-submitted)
- Email order confirmation (SendGrid integration)

### P2 — Nice to Have
- User account / order history
- Real payment processing (Stripe)
- Inventory management admin panel
- Advanced 3D: GLTF model loading for realistic chocolate bars
- Animated chocolate pouring scene on story page
- Newsletter signup integration

## Next Tasks
1. Add Stripe real payment processing
2. Implement product search on shop page
3. Add user authentication and order history
4. Enhance 3D scenes with GLTF models
