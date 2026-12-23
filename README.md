# Shree Lakshmi Textiles & Cosmetics — Corporate & E-Commerce Website

Production-ready React + TypeScript + Vite + Tailwind CSS + Cloudflare Pages website for **SHREE LAKSHMI TEXTILES & COSMETICS** (`https://shreelakhsmitex.com`).

> **Important Pre-Launch Checklist:** All product prices, stock counts, demo policies, and Merchant Center feed entries are clearly labelled **DEMO** during development. Confirm actual company pricing, legal policies, Google service IDs, email API key, admin credentials, and Razorpay keys before accepting live orders.

---

## Business Details

- **Name:** Shree Lakshmi Textiles & Cosmetics
- **Tagline:** Quality Textiles. Premium Fashion. Beauty & Lifestyle.
- **Established:** 2023
- **Divisions:** Textile & Garments Trading · Promotional Textile Printing Works · Fashion Accessories · Cosmetics & Beauty Products
- **Address:** TC No. 55, Mariam Plaza, Ground Floor, Vrindavan Lane, Chalai, Thiruvananthapuram – 695036, Kerala, India.
- **Phone:** [+91 7736464652](tel:+917736464652) *(No WhatsApp links or widgets anywhere)*
- **Email:** [info@shreelakhsmitex.com](mailto:info@shreelakhsmitex.com)

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite 6, Tailwind CSS 3, React Router 6, Framer Motion, Lucide Icons
- **3D & Performance:** Lightweight hardware-accelerated CSS 3D transforms & mouse-reactive parallax (no heavy WebGL bundles), route-level code splitting (`React.lazy`), lazy-loaded images, manual Rollup vendor chunks, and `prefers-reduced-motion` support
- **Cinematic Intro:** Matte-black full-screen logo reveal using the official `public/images/logo-mark.png` crest untouched, shown once per session (`sessionStorage`), skippable, non-blocking for SEO crawlers
- **Backend (Cloudflare Pages Functions):**
  - `POST /api/contact` — Validated enquiry handler with honeypot spam guard, optional Turnstile CAPTCHA verification, and Resend HTTP email delivery to `info@shreelakhsmitex.com`
  - `POST /api/orders` — Server-side order intake & Razorpay order initialization
  - `POST /api/payments/verify` — Razorpay HMAC-SHA256 signature verification via Web Crypto
  - `POST /api/admin/login` — Timing-safe admin login returning HMAC-signed session tokens
- **Database Schema:** Ready-to-run Cloudflare D1 SQLite schema in [`schema.sql`](schema.sql)

---

## Pages Included

| Route | Page |
| --- | --- |
| `/` | Home (Cinematic intro + 3D Hero + all 16+ editorial & shopping sections) |
| `/about` | About Us |
| `/products` | All Products (30 demo items, search, category filter, price slider, sorting) |
| `/textiles-fabrics` | Textiles & Fabrics |
| `/garments` | Garments |
| `/fashion-accessories` | Fashion Accessories |
| `/cosmetics-beauty` | Cosmetics & Beauty |
| `/products/:slug` | Product Details (specs, stock, qty, Add to Cart, Buy Now, related, Product JSON-LD) |
| `/textile-printing` | Promotional & Custom Textile Printing + Quote Form |
| `/gallery` | Filterable Gallery with Lightbox |
| `/contact` | Contact Us (`tel:`, `mailto:`, email enquiry form, Google Map, FAQs) |
| `/cart` | Shopping Cart |
| `/checkout` | Checkout (Razorpay test-mode architecture + configurable COD) |
| `/orders` | Customer Order History |
| `/admin` | Admin Dashboard (Products CRUD + photo upload, Categories, Orders, Enquiries, Settings) |
| `/privacy-policy` | Privacy Policy (editable template) |
| `/terms-conditions` | Terms & Conditions (editable template) |
| `/shipping-delivery-policy` | Shipping & Delivery Policy (editable template) |
| `/return-refund-policy` | Return & Refund Policy (editable template) |
| `*` | Custom 404 Page |

---

## Local Development

1. Install **Node.js LTS** (v20 or v22) if not already installed.
2. Copy environment variables:
   ```bash
   cp .env.example .env
   ```
3. Install dependencies and start the dev server:
   ```bash
   npm install
   npm run dev
   ```
4. Build production bundle:
   ```bash
   npm run build
   ```

---

## Deploying to Cloudflare Pages

1. Push this project to GitHub (keep the legacy `website/` backup folder ignored or excluded).
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Under **Settings → Environment Variables**, configure all keys listed in [`.env.example`](.env.example):
   - **Public (`VITE_*`):** `VITE_SITE_URL`, `VITE_GTM_ID` or `VITE_GA4_MEASUREMENT_ID` *(never duplicate GA4 inside both GTM and standalone)*, `VITE_GSC_VERIFICATION`, `VITE_GOOGLE_ADS_ID`, `VITE_GOOGLE_ADS_*_LABEL`, `VITE_TURNSTILE_SITE_KEY`, `VITE_RAZORPAY_KEY_ID` (test mode first)
   - **Server-only Secrets (Encrypted):** `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_TOKEN_SECRET`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `TURNSTILE_SECRET_KEY`
4. Optional: Create a D1 database (`wrangler d1 create shree_lakshmi_store`), execute [`schema.sql`](schema.sql), and uncomment the `[[d1_databases]]` block in [`wrangler.toml`](wrangler.toml).
5. Add custom domain `shreelakhsmitex.com` under **Custom Domains**.

---

## Google Services & SEO Setup

- **Google Search Console:** Add domain property `shreelakhsmitex.com`, add the provided DNS TXT record (or set `VITE_GSC_VERIFICATION`), and submit `https://shreelakhsmitex.com/sitemap.xml`.
- **Google Analytics 4 / Tag Manager:** Configure `VITE_GTM_ID` **or** `VITE_GA4_MEASUREMENT_ID` in `.env` — events wired include `page_view`, `view_item`, `add_to_cart`, `begin_checkout`, `purchase`, `generate_lead`, and `phone_click`.
- **Google Ads:** Set `VITE_GOOGLE_ADS_ID` plus purchase/lead/phone conversion labels.
- **Google Merchant Center:** Use [`public/merchant-feed.xml`](public/merchant-feed.xml) as the feed template after replacing demo prices and adding verified GTINs/MPNs.
- **Structured Data:** `Organization`, `LocalBusiness`, `WebSite`, `Product`, and `BreadcrumbList` JSON-LD (zero fabricated ratings, reviews, or certifications).

---

## Notes on Demo Imagery

Custom luxury photography was generated for the Hero banner, Silk fabric, all 7 Fashion Accessories, Lipstick, Face Cream, Face Wash, and Beauty Accessories. Five items (`Rayon Fabric`, `Ladies Fancy Top`, `Compact Powder`, `Kajal`, and `Body Lotion`) are flagged `isDemoImage: true` in [`src/data/products.ts`](src/data/products.ts) so the owner can upload final product photos directly from `/admin`.

Legacy static backup files remain untouched inside `website/`.
