import { CategorySlug, Product } from '../types';

const BRAND = 'Shree Lakshmi Textiles & Cosmetics';

type ProductSeed = [
  sku: string,
  name: string,
  category: CategorySlug,
  originalPrice: number,
  offerPrice: number,
  unit: string,
  stock: number,
  image: string,
  description: string,
  highlights: string[],
  featured?: boolean,
  bestSeller?: boolean,
  popularity?: number
];

function buildProduct(t: ProductSeed, idx: number): Product {
  const [
    sku,
    name,
    category,
    originalPrice,
    offerPrice,
    unit,
    stock,
    image,
    description,
    highlights,
    featured = false,
    bestSeller = false,
    popularity = 76 + ((idx * 5) % 22),
  ] = t;

  const slug = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return {
    id: `prod-${slug}`,
    slug,
    sku,
    name,
    category,
    description,
    highlights,
    originalPrice,
    offerPrice,
    unit,
    stock,
    availability: stock <= 0 ? 'out_of_stock' : stock <= 8 ? 'low_stock' : 'in_stock',
    image,
    brand: BRAND,
    featured,
    bestSeller,
    popularity,
    isDemoPrice: false,
    createdAt: '2026-12-25T00:00:00Z',
  };
}

/**
 * STRICT 1-TO-1 UNIQUE CATALOGUE (53 Distinct Products · 53 Unique Photos)
 * Every single product has a unique SKU, unique slug, unique name, and unique photograph —
 * zero repeated product photos anywhere in the catalogue.
 * Owner can add more unique products with uploaded photos anytime inside /admin.
 */
const CATALOG_SEEDS: ProductSeed[] = [
  // ======================== TEXTILES & FABRICS (15 Unique Photos) ========================
  ['SLTC-TEX-001', 'Cotton Fabric', 'textiles-fabrics', 240, 175, 'mtr', 180, '/images/cotton.jpg', 'Breathable everyday woven cotton fabric suited for tailoring, shirts, kurtis, and bulk garment supply.', ['Soft breathable weave', 'Versatile for everyday apparel', 'Retail & wholesale lengths'], true, true, 96],
  ['SLTC-TEX-002', 'Premium Cotton Shirting', 'textiles-fabrics', 360, 265, 'mtr', 95, '/images/mens-cloth.jpg', 'Fine-count smooth-finish cotton fabric crafted for crisp formal shirting and summer tailoring.', ['Smooth fine-count finish', 'Refined drape & breathability', 'Ideal for boutiques & tailors'], true, false, 89],
  ['SLTC-TEX-003', 'Polyester Fabric', 'textiles-fabrics', 180, 125, 'mtr', 220, '/images/polyester.jpg', 'Durable, easy-care polyester fabric rolls designed for uniforms, events, and commercial supply.', ['Low-wrinkle durability', 'Suited for uniforms & events', 'Consistent bulk rolls'], false, true, 88],
  ['SLTC-TEX-004', 'Printed Fabric Roll', 'textiles-fabrics', 299, 215, 'mtr', 74, '/images/print-fabric.jpg', 'Contemporary motif and pattern-printed fabric rolls ideal for dresses, kurtis, and boutique lines.', ['Crisp pattern definition', 'Boutique garment cutting ready', 'Custom prints available'], true, false, 87],
  ['SLTC-TEX-005', 'Rayon Blend Fabric Rolls', 'textiles-fabrics', 260, 189, 'mtr', 110, '/images/materials.jpg', 'Fluid lightweight rayon and blended fabric rolls offering soft tropical drape for everyday apparel.', ['Fluid graceful drape', 'Comfortable tropical feel', 'Popular for kurtis & tops'], false, false, 84],
  ['SLTC-TEX-006', 'Pure Silk Occasion Fabric', 'textiles-fabrics', 999, 699, 'mtr', 36, '/images/silk.jpg', 'Lustrous champagne-gold and black silk fabric featuring an elegant sheen and rich fall for festive attire.', ['Rich natural-look lustre', 'Festive & occasion wear', 'Curated classic shades'], true, true, 98],
  ['SLTC-TEX-007', 'Salwar Kameez Dress Material', 'textiles-fabrics', 950, 699, 'set', 48, '/images/salwar.jpg', 'Curated unstitched salwar kameez dress material sets combining refined patterns and comfortable weaves.', ['Top, bottom & dupatta set', 'Retail & wholesale ready', 'Classic & modern motifs'], true, false, 90],
  ['SLTC-TEX-008', 'Designer Border Saree', 'textiles-fabrics', 1299, 899, 'pc', 28, '/images/sarees.jpg', 'Traditional and contemporary sarees featuring refined borders and graceful drape for festive occasions.', ['Fine border detailing', 'Festive & everyday options', 'Single & bulk orders'], true, true, 94],
  ['SLTC-TEX-009', 'Poplin Suiting & Shirting', 'textiles-fabrics', 280, 199, 'mtr', 140, '/images/textile-trading.jpg', 'Tightly woven smooth poplin and suiting fabric ideal for crisp office shirts and tailored uniforms.', ['Crisp structured finish', 'Wash-durable weave', 'Bulk uniform compatible'], false, false, 82],
  ['SLTC-TEX-010', 'Georgette Drape Fabric', 'textiles-fabrics', 350, 259, 'mtr', 88, '/images/textile.jpg', 'Graceful crepe-textured georgette offering bouncy drape for sarees, dupattas, and flared dresses.', ['Airy crinkled drape', 'Lightweight occasion fabric', 'Easy pleating'], false, false, 83],
  ['SLTC-TEX-011', 'Linen & Herringbone Rolls', 'textiles-fabrics', 599, 449, 'mtr', 54, '/images/gallery-1.jpg', 'Textured charcoal, ivory, and champagne linen-herringbone fabric rolls for tailored blazers and resort wear.', ['Cool breathable weave', 'Refined herringbone texture', 'Tailoring-grade width'], true, false, 91],
  ['SLTC-TEX-012', 'Tailoring Swatch & Canvas Pack', 'textiles-fabrics', 499, 349, 'pack', 62, '/images/gallery-3.jpg', 'Curated organic neutral fabric rolls paired with matching textile swatches for designers and tailors.', ['Natural matte palette', 'Sample ring included', 'Boutique sourcing pack'], false, false, 80],
  ['SLTC-TEX-013', 'Satin Silk-Blend Drape', 'textiles-fabrics', 499, 369, 'mtr', 72, '/images/gallery-7.jpg', 'Smooth glossy satin silk-blend fabric in onyx, bronze, and ivory for evening gowns and luxury blouses.', ['Luminous mirror sheen', 'Silky fluid movement', 'Rich evening tones'], false, true, 89],
  ['SLTC-TEX-014', 'Handloom Cotton & Waffle Stack', 'textiles-fabrics', 449, 329, 'mtr', 66, '/images/gallery-8.jpg', 'Artisanal neutral handloom and waffle-textured cotton bolts suited for resort wear and home textiles.', ['Textured artisanal weave', 'Breathable soft feel', 'Apparel & home linen'], false, false, 85],
  ['SLTC-TEX-015', 'Gold Thread & Lace Trim Kit', 'textiles-fabrics', 399, 279, 'kit', 90, '/images/gallery-10.jpg', 'Complete tailoring finishing set with metallic gold thread spools, herringbone ribbon, and fabric trims.', ['Metallic gold spools', 'Herringbone ribbon trim', 'Boutique finishing kit'], false, false, 78],

  // ======================== GARMENTS (17 Unique Photos) ========================
  ['SLTC-GAR-001', "Men's Casual Shirt", 'garments', 899, 599, 'pc', 64, '/images/mens.jpg', 'Cleanly tailored ready-made men’s casual shirt suitable for everyday smart wear and retail boutiques.', ['Smart everyday fit', 'Breathable shirting weave', 'Multi-size stock'], true, true, 93],
  ['SLTC-GAR-002', "Men's Round-Neck T-Shirt", 'garments', 599, 399, 'pc', 112, '/images/casual.jpg', 'Comfortable everyday men’s T-shirt designed for casual daily wear and clean modern styling.', ['Soft knit comfort', 'Clean modern silhouette', 'Custom print compatible'], false, false, 86],
  ['SLTC-GAR-003', "Women's Kurti", 'garments', 799, 549, 'pc', 58, '/images/womens.jpg', 'Contemporary women’s kurti crafted for office wear, festive gatherings, and all-day comfort.', ['Versatile styling', 'Breathable comfortable cut', 'Retail & boutique ready'], true, true, 95],
  ['SLTC-GAR-004', 'Ready-Made Garments Pack', 'garments', 750, 499, 'pc', 85, '/images/readymade.jpg', 'Retail-ready folded garment assortment prepared for shop owners, resellers, and bulk buyers.', ['Neat retail packaging', 'Wholesale & single orders', 'Consistent sizing'], false, false, 79],
  ['SLTC-GAR-005', 'Corporate Uniform Polo', 'garments', 599, 399, 'pc', 150, '/images/uniforms.jpg', 'Coordinated collared polo uniform shirts tailored for staff teams, showrooms, and offices.', ['Custom logo printing ready', 'Durable workwear build', 'Team bulk ordering'], true, false, 85],
  ['SLTC-GAR-006', 'Promotional Cotton T-Shirt', 'garments', 299, 189, 'pc', 300, '/images/tshirts.jpg', 'Bulk-ready promotional cotton T-shirts ideal for brand activations, events, and colleges.', ['Logo printing compatible', 'Cost-effective bulk runs', 'Multiple colours'], false, true, 91],
  ['SLTC-GAR-007', "Women's Festive Apparel Edit", 'garments', 1299, 899, 'pc', 42, '/images/garments.jpg', 'Curated ready-to-wear women’s festive apparel selected for comfort and polished seasonal appeal.', ['Polished occasion finish', 'Easy pairing options', 'Modern boutique appeal'], false, false, 87],
  ['SLTC-GAR-008', "Men's Formal Blazer & Shirt Set", 'garments', 3499, 2499, 'set', 22, '/images/gallery-2.jpg', 'Tailored charcoal, sand, and ivory formal blazer and shirt capsule for business and weddings.', ['Sharp tailored lapels', 'Breathable structured cloth', 'Executive styling'], true, true, 94],
  ['SLTC-GAR-009', 'Gold Screen-Printed Event Tee', 'garments', 499, 329, 'pc', 140, '/images/gallery-4.jpg', 'Jet-black cotton tee customized with high-definition metallic gold screen printing for brands & events.', ['Metallic gold ink print', 'Soft heavy cotton jersey', 'Custom logo ready'], false, false, 88],
  ['SLTC-GAR-010', 'Polo Uniform & Canvas Tote Combo', 'garments', 899, 629, 'set', 80, '/images/gallery-5.jpg', 'Coordinated trio-tone staff polo uniform paired with an unbleached heavy canvas tote bag.', ['Onboarding kit favourite', 'Logo printing ready', 'Neutral luxury palette'], false, false, 86],
  ['SLTC-GAR-011', "Women's Pintuck Linen Tops", 'garments', 1099, 749, 'pc', 48, '/images/gallery-6.jpg', 'Minimalist band-collar pintuck linen and silk-blend tops in ivory, champagne, and obsidian black.', ['Fine pintuck chest pleats', 'Airy breathable weave', 'Refined office elegance'], true, false, 92],
  ['SLTC-GAR-012', "Men's Contrast-Trim Polo & Shirts", 'garments', 1199, 799, 'pc', 56, '/images/gallery-9.jpg', 'Smart knit polos and casual button-downs finished with subtle champagne-gold collar tipping.', ['Contrast collar tipping', 'Espresso, black & ivory', 'Smart-casual staple'], false, false, 89],
  ['SLTC-GAR-013', 'Folded Chino & Linen Capsule', 'garments', 2199, 1549, 'set', 35, '/images/gallery-12.jpg', 'Complete wardrobe trio pairing combed ivory tee, sand stretch chinos, and dark linen overshirt.', ['Coordinated 3-piece edit', 'Versatile neutral tones', 'Gift-ready fold'], true, false, 90],
  ['SLTC-GAR-014', 'Branded Staff Uniform Shirt', 'garments', 699, 469, 'pc', 120, '/images/print-uniform.jpg', 'Tailored workwear uniform shirt built for custom chest logo branding across hospitality & retail.', ['Durable twill construction', 'Sharp logo placement', 'Team-size runs'], false, false, 81],
  ['SLTC-GAR-015', 'Custom Printed Event Garment', 'garments', 749, 499, 'pc', 95, '/images/print-garment.jpg', 'High-visibility promotional apparel finished for trade shows, product launches, and corporate teams.', ['Crisp colour-fast print', 'Multi-size availability', 'Bulk order ready'], false, false, 80],
  ['SLTC-GAR-016', 'Custom Printed Canvas Tote Bag', 'garments', 249, 159, 'pc', 210, '/images/custom.jpg', 'Reusable heavy canvas promo tote bag engineered for boutique packaging and branded event giveaways.', ['Reinforced stitched handles', 'Screen-print surface', 'Eco reusable carry'], false, false, 83],
  ['SLTC-GAR-017', 'Promotional Campaign Merch Pack', 'garments', 549, 369, 'pack', 130, '/images/promo.jpg', 'Curated promotional apparel and branding merchandise pack ready for corporate campaigns.', ['Campaign-ready finish', 'Custom logo options', 'Fast bulk quote'], false, false, 77],
  ['SLTC-GAR-018', 'Italian-Style Charcoal Suit', 'garments', 6499, 4599, 'set', 18, '/images/italian-suit-charcoal.jpg', 'Tailored Italian-style charcoal wool two-piece men’s suit jacket and matching trousers paired with crisp shirt styling.', ['Sharp structured Italian cut', 'Two-piece blazer & trousers', 'Executive & wedding staple'], true, true, 97],
  ['SLTC-GAR-019', 'Matte-Black Oversized Hoodie', 'garments', 1499, 999, 'pc', 46, '/images/hoodie-black.jpg', 'Heavyweight matte-black combed cotton fleece oversized pullover hoodie crafted for relaxed modern streetwear.', ['Heavyweight brushed fleece', 'Relaxed drop-shoulder fit', 'Deep matte-black finish'], true, true, 95],

  // ======================== FASHION ACCESSORIES (11 Unique Photos — Every Bag Different!) ========================
  ['SLTC-ACC-001', 'Black Leather-Look Handbag', 'fashion-accessories', 1699, 1199, 'pc', 22, '/images/handbag.jpg', 'Structured matte-black leather-look handbag finished with gold clasp hardware and chain shoulder strap.', ['Champagne-gold hardware', 'Structured silhouette', 'Hand & shoulder carry'], true, true, 98],
  ['SLTC-ACC-002', 'Cognac Tan Leather Office Tote', 'fashion-accessories', 2199, 1499, 'pc', 18, '/images/tote-bag.jpg', 'Spacious cognac tan structured tote bag with double handles and gold buckle accents for work & travel.', ['Fits laptops & notebooks', 'Rich cognac grain finish', 'Gold buckle detailing'], true, true, 96],
  ['SLTC-ACC-003', 'Ivory Quilted Chain Sling Bag', 'fashion-accessories', 1499, 1049, 'pc', 26, '/images/sling-bag.jpg', 'Compact ivory-white diamond-quilted evening crossbody bag accented with gold chain strap & turn-lock.', ['Trending quilted ivory', 'Gold turn-lock clasp', 'Effortless evening sling'], true, false, 94],
  ['SLTC-ACC-004', 'Champagne Gold Box Clutch', 'fashion-accessories', 1399, 949, 'pc', 20, '/images/gold-clutch.jpg', 'Glamorous hard-shell champagne-gold box clutch purse crowned with a refined faux-pearl clasp.', ['Hard protective shell', 'Statement pearl clasp', 'Bridal & party icon'], true, false, 93],
  ['SLTC-ACC-005', 'Quilted Black Zip Wallet', 'fashion-accessories', 799, 549, 'pc', 34, '/images/wallet.jpg', 'Sleek quilted black zip-around ladies wallet with warm gold-tone trim organizing cards and cash.', ['Quilted textured exterior', 'Full zip-around security', 'Gift-ready finish'], false, false, 90],
  ['SLTC-ACC-006', 'Gold & Pearl Drop Earrings', 'fashion-accessories', 499, 329, 'pair', 46, '/images/earrings.jpg', 'Modern sculptural gold-tone drop earrings accented with delicate pearl details for festive wear.', ['Gold-tone & pearl accent', 'Lightweight comfortable drop', 'Ethnic & modern pairing'], true, true, 92],
  ['SLTC-ACC-007', 'Layered Gold Medallion Necklace', 'fashion-accessories', 899, 599, 'pc', 26, '/images/necklace.jpg', 'Layered gold-tone chain necklace finished with a minimalist polished medallion pendant.', ['Layered chain styling', 'Polished medallion charm', 'Adjustable clasp'], true, false, 89],
  ['SLTC-ACC-008', 'Antique Gold Festive Bangles Set', 'fashion-accessories', 1199, 799, 'set', 28, '/images/bangles.jpg', 'Artfully stacked antique matte and polished gold-tone Indian festive bangles ideal for weddings & sarees.', ['Multi-texture gold stack', 'Pairs with silk sarees', 'Festive bridal staple'], true, true, 95],
  ['SLTC-ACC-009', 'Gold Cuff & Chain Bracelet Duo', 'fashion-accessories', 549, 369, 'pc', 14, '/images/bracelet.jpg', 'Minimalist gold-tone cuff and delicate chain bracelet duo crafted to elevate watches and evening wear.', ['Polished gold-tone sheen', 'Clean stackable shape', 'Ideal for gifting'], false, false, 85],
  ['SLTC-ACC-010', 'Satin Scrunchie & Hair Claw Set', 'fashion-accessories', 399, 249, 'set', 60, '/images/hair-accessories.jpg', 'Curated set featuring champagne satin scrunchies, brushed gold claw clip, and pearl-adorned hairpins.', ['Gentle satin scrunchies', 'Gold claw clip included', 'Pearl hairpins set'], false, false, 86],
  ['SLTC-ACC-011', 'Classic Black Acetate Sunglasses', 'fashion-accessories', 999, 649, 'pc', 19, '/images/sunglasses.jpg', 'Glossy black acetate-style women’s sunglasses accented with subtle brushed gold temple detailing.', ['Timeless dark silhouette', 'Gold-tone temple accent', 'Balanced lightweight frame'], true, false, 88],

  // ======================== COSMETICS & BEAUTY (8 Unique Photos — Every Item Different!) ========================
  ['SLTC-COS-001', 'Daily Moisturizing Face Cream', 'cosmetics-beauty', 599, 429, 'jar', 40, '/images/face-cream.jpg', 'Lightweight moisturizing face cream packaged in a frosted glass jar with champagne-gold lid.', ['Smooth creamy hydration', 'Frosted vanity jar', 'Everyday skincare step'], true, true, 93],
  ['SLTC-COS-002', 'Gentle Foaming Face Wash', 'cosmetics-beauty', 399, 289, 'bottle', 54, '/images/face-wash.jpg', 'Refreshing matte-beige pump facial cleanser crafted to lift daily impurities gently.', ['Convenient pump bottle', 'Daily cleansing essential', 'Balanced clean rinse'], false, false, 86],
  ['SLTC-COS-003', 'Amber Glow Vitamin Serum', 'cosmetics-beauty', 899, 629, 'bottle', 34, '/images/serum.jpg', 'Lightweight frosted amber dropper facial glow serum with brushed gold collar for luminous skin.', ['Fast-absorbing golden drops', 'Morning & night ritual', 'Layers under moisturizer'], true, true, 96],
  ['SLTC-COS-004', 'Velvet Rose-Crimson Lipstick', 'cosmetics-beauty', 549, 379, 'pc', 65, '/images/lipstick.jpg', 'Rich velvety rose-crimson lipstick encased in a sleek matte-black and brushed gold tube.', ['Rich pigmented payoff', 'Matte-black & gold casing', 'Smooth creamy glide'], true, true, 97],
  ['SLTC-COS-005', 'Matte-Black Compact Powder', 'cosmetics-beauty', 449, 319, 'pc', 38, '/images/compact-powder.jpg', 'Silky pressed beige compact powder inside a mirrored matte-black and champagne-gold case.', ['Built-in vanity mirror', 'Smooth even matte finish', 'Travel touch-up ready'], false, false, 88],
  ['SLTC-COS-006', 'Velvet-Black Kajal Pencil', 'cosmetics-beauty', 249, 179, 'pc', 90, '/images/kajal.jpg', 'Sleek matte-black and gold kajal eyeliner pencil delivering intense deep-black glide definition.', ['Rich deep-black line', 'Smooth glide formula', 'Everyday eye staple'], false, true, 91],
  ['SLTC-COS-007', 'Botanical Moisturizing Body Lotion', 'cosmetics-beauty', 499, 349, 'bottle', 44, '/images/body-lotion.jpg', 'Fast-absorbing everyday body lotion in a warm-beige pump bottle for smooth all-day comfort.', ['Silky non-greasy moisture', 'Easy pump dispenser', 'Daily tropical care'], false, false, 84],
  ['SLTC-COS-008', 'Gold-Ferrule Brush & Curler Set', 'cosmetics-beauty', 699, 479, 'set', 30, '/images/beauty-accessories.jpg', 'Minimalist beauty toolkit with three gold-ferrule brushes, teardrop blending sponge, and rose-gold curler.', ['Curated vanity essentials', 'Ultra-soft bristles', 'Gift-ready tool set'], true, false, 90],
];

export const DEFAULT_PRODUCTS: Product[] = CATALOG_SEEDS.map((tuple, idx) =>
  buildProduct(tuple, idx)
);
