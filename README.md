<p align="center">
  <img src="images/logo.png" alt="Shree Lakshmi Tex Logo" width="260">
</p>

<h1 align="center">Shree Lakshmi Tex</h1>

<p align="center">
  Official static website for <strong>Shree Lakshmi Tex</strong> (Est. 2023) — Chalai, Thiruvananthapuram, Kerala.<br>
  <a href="https://shreelakhsmitex.com">Website</a> ·
  <a href="https://wa.me/917736464652">WhatsApp Enquiry</a> ·
  <a href="tel:+917736464652">+91 7736464652</a>
</p>

---

## Business Divisions

Shree Lakshmi Tex operates five distinct divisions:

1. **Textile Trading** — Salwar kameez, sarees, and men's cloth material for wholesale and retail.
2. **Textile Material Trading** — Cotton fabrics, polyester fabrics, and bulk textile material rolls.
3. **Garments Trading** — Men's, women's, casual, ready-made garments, and corporate uniforms.
4. **Promotional Textile Printing** — Promotional T-shirt, corporate uniform, event, and bulk branding prints.
5. **Textile Printing** — Custom fabric printing and bespoke textile design services.

---

## Pages Included

| Page | Description |
| --- | --- |
| [`index.html`](index.html) | Homepage with 4-slide hero carousel, 5-division overview, Products & Selling Prices slider, Promotional Print & Material Trading slider, gallery preview, and contact map. |
| [`about.html`](about.html) | Company overview, 5 business activities, vision, mission, commitment, and values. |
| [`products.html`](products.html) | Full product catalogue grouped by division with indicative Kerala selling prices (`₹`), MRP comparison, in-page anchors, sticky jump-bar, and printing rate slider. |
| [`textile-printing.html`](textile-printing.html) | Dedicated Promotional Textile Printing and Custom Textile Printing rates with anchor links and WhatsApp quote form. |
| [`showcase.html`](showcase.html) | Full-length scrolling showcase with sticky jump-bar, lookbook, full price slider, division comparison, ordering workflow, FAQs, and WhatsApp Quick Enquiry Desk. |
| [`gallery.html`](gallery.html) | 12-photo gallery where every image links directly to its corresponding product or printing section. |
| [`contact.html`](contact.html) | Contact details, WhatsApp link, enquiry form (submits directly to WhatsApp), and Google Map embed. |

---

## Key Features

- **Dark-gold luxury theme:** `#151515` charcoal, `#D6B56D` antique gold, `#FAF9F6` ivory, and `#F3EDE3` beige.
- **Interactive sliders (vanilla JS):** Auto-playing hero slider and touch-swipe horizontal card carousels with prev/next arrows and dot indicators — zero external JS frameworks.
- **Indicative Kerala selling prices (`₹`):** Strikethrough MRP, selling price, unit (`/ set`, `/ pc`, `/ mtr`, `/ design`), and `% OFF` badges across products and printing services.
- **Direct WhatsApp ordering:** Every product, printing service, and enquiry form opens WhatsApp (`https://wa.me/917736464652`) with a pre-filled message.
- **In-page anchor linking:** Sticky jump-bars and direct links (`products.html#prod-salwar`, `textile-printing.html#cat-promo-print`, etc.).
- **SEO & icons:** `robots.txt`, `sitemap.xml`, Open Graph tags (`og:image`), `LocalBusiness` JSON-LD schema, and transparent gold PNG logo + favicon.

---

## Project Structure

```text
.
├── index.html
├── about.html
├── products.html
├── textile-printing.html
├── showcase.html
├── gallery.html
├── contact.html
├── style.css
├── script.js
├── vercel.json
├── robots.txt
├── sitemap.xml
└── images/
    ├── logo.png            # Full transparent gold logo (footer & OG preview)
    ├── logo-mark.png       # Header golden crest mark
    ├── favicon.png         # Browser tab / mobile icon (192x192)
    └── *.jpg               # Product, textile, printing & gallery photography
```

---

## Deployment

### Vercel (Recommended with GitHub)
1. Import **`arfathabdulla154-sys/website`** at [vercel.com/new](https://vercel.com/new).
2. Keep **Framework Preset** as **Other** (no build command or output directory change needed — [`vercel.json`](vercel.json) configures caching and security headers).
3. Under **Project Settings → Domains**, add `shreelakhsmitex.com` and copy the DNS records Vercel provides into **Hostinger → Domains → DNS**.
4. Any push to `main` automatically deploys.

### Hostinger / Static Hosting
Upload all files in the root folder (including `images/`) directly into `public_html/`. No database, Node.js, or PHP is required.

---

## Local Preview

Open [`index.html`](index.html) directly in any modern browser — no build step required.

---

## Contact

- **Business:** Shree Lakshmi Tex (Established 2023)
- **Phone:** [+91 7736464652](tel:+917736464652)
- **WhatsApp:** [https://wa.me/917736464652](https://wa.me/917736464652)
- **Address:** TC No. 55, Mariam Plaza, Ground Floor, Vrindavan Lane, Chalai, Thiruvananthapuram – 695036, Kerala, India.

---

© 2026 Shree Lakshmi Tex. All Rights Reserved.
