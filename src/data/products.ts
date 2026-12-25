import { CategorySlug, Product } from '../types';
import { TRENDING_SEEDS } from './trendingProducts';

const BRAND = 'Shree Lakshmi Textiles & Cosmetics';

type SeedTuple = [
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

function buildProduct(t: SeedTuple, idx: number): Product {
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
    popularity = 70 + ((idx * 7) % 28),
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
    createdAt: '2026-12-23T00:00:00Z',
  };
}

/**
 * Full 108-Product Catalogue for Shree Lakshmi Textiles & Cosmetics
 * Owner can add, edit, delete, or adjust any price, offer price, stock, or photo via /admin.
 */
const CATALOG_SEEDS: SeedTuple[] = [
  // ======================== TEXTILES & FABRICS (28) ========================
  ['SLTC-TEX-001', 'Cotton Fabric', 'textiles-fabrics', 240, 175, 'mtr', 180, '/images/cotton.jpg', 'Breathable everyday woven cotton fabric suited for tailoring, shirts, kurtis, and bulk garment trading requirements.', ['Soft breathable weave', 'Versatile for everyday apparel', 'Retail & wholesale lengths'], true, true, 96],
  ['SLTC-TEX-002', 'Premium Cotton Fabric', 'textiles-fabrics', 360, 265, 'mtr', 95, '/images/mens-cloth.jpg', 'Fine-count smooth-finish cotton fabric crafted for crisp formal shirting, boutique ethnic wear, and summer tailoring.', ['Smooth fine-count finish', 'Refined drape & breathability', 'Ideal for boutiques & tailors'], true, false, 89],
  ['SLTC-TEX-003', 'Polyester Fabric', 'textiles-fabrics', 180, 125, 'mtr', 220, '/images/polyester.jpg', 'Durable, easy-care polyester fabric rolls designed for uniforms, promotional apparel, events, and commercial supply.', ['Low-wrinkle durability', 'Suited for uniforms & events', 'Consistent bulk rolls'], false, true, 88],
  ['SLTC-TEX-004', 'Printed Fabric', 'textiles-fabrics', 299, 215, 'mtr', 74, '/images/print-fabric.jpg', 'Contemporary motif and pattern-printed fabric rolls ideal for custom dresses, kurtis, shirts, and seasonal collections.', ['Crisp pattern definition', 'Boutique garment cutting ready', 'Custom prints available'], true, false, 87],
  ['SLTC-TEX-005', 'Rayon Fabric', 'textiles-fabrics', 260, 189, 'mtr', 110, '/images/materials.jpg', 'Fluid, lightweight rayon fabric with soft drape suited for kurtis, flowing dresses, tunics, and comfortable everyday fashion.', ['Fluid graceful drape', 'Comfortable tropical feel', 'Popular for kurtis & tops'], false, false, 84],
  ['SLTC-TEX-006', 'Silk Fabric', 'textiles-fabrics', 999, 699, 'mtr', 36, '/images/silk.jpg', 'Lustrous silk-tone occasion fabric featuring an elegant sheen and rich fall for festive attire, blouses, and couture tailoring.', ['Rich natural-look lustre', 'Festive & occasion wear', 'Curated classic shades'], true, true, 98],
  ['SLTC-TEX-007', 'Salwar Kameez Dress Material', 'textiles-fabrics', 950, 699, 'set', 48, '/images/salwar.jpg', 'Curated unstitched salwar kameez dress material sets combining refined patterns and comfortable fabrics.', ['Top, bottom & dupatta set', 'Retail & wholesale ready', 'Classic & modern motifs'], true, false, 90],
  ['SLTC-TEX-008', 'Designer Border Saree', 'textiles-fabrics', 1299, 899, 'pc', 28, '/images/sarees.jpg', 'Traditional and contemporary sarees featuring refined borders and graceful drape suited for festive occasions.', ['Fine border detailing', 'Festive & everyday options', 'Single & bulk orders'], true, true, 94],
  ['SLTC-TEX-009', 'Kerala Kasavu Cotton Saree', 'textiles-fabrics', 1599, 1149, 'pc', 32, '/images/sarees.jpg', 'Classic ivory cotton saree accented with traditional champagne-gold kasavu border ideal for Onam and weddings.', ['Authentic kasavu styling', 'Lightweight breathable cotton', 'Gift-ready fold'], true, true, 95],
  ['SLTC-TEX-010', 'Handloom Cotton Fabric', 'textiles-fabrics', 320, 239, 'mtr', 86, '/images/cotton.jpg', 'Textured handloom-weave cotton fabric prized for crisp comfort in shirts, ethnic dresses, and Kerala weather.', ['Artisanal slub weave', 'Natural breathable finish', 'Ideal for kurtas & shirts'], false, false, 81],
  ['SLTC-TEX-011', 'Pure Linen Blend Fabric', 'textiles-fabrics', 599, 449, 'mtr', 54, '/images/mens-cloth.jpg', 'Airy linen-cotton blend shirting and dress material with understated matte elegance for formal and resort wear.', ['Cool breathable weave', 'Refined linen texture', 'Easy-tailor width'], false, false, 86],
  ['SLTC-TEX-012', 'Poplin Cotton Shirting', 'textiles-fabrics', 280, 199, 'mtr', 140, '/images/textile-trading.jpg', 'Tightly woven smooth poplin cotton ideal for crisp office shirts, school uniforms, and lining applications.', ['Crisp structured finish', 'Wash-durable weave', 'Bulk uniform compatible'], false, false, 78],
  ['SLTC-TEX-013', 'Cambric Cotton Fabric', 'textiles-fabrics', 230, 169, 'mtr', 125, '/images/cotton.jpg', 'Fine, lightweight plain-weave cambric cotton favoured for women’s kurtis, summer tops, and delicate linings.', ['Ultra-light plain weave', 'Soft against skin', 'Print & embroidery friendly'], false, false, 77],
  ['SLTC-TEX-014', 'Muslin Cotton Fabric', 'textiles-fabrics', 340, 249, 'mtr', 68, '/images/materials.jpg', 'Delicate breathable muslin cloth suitable for airy summer wear, layered drapes, and soft boutique garments.', ['Feather-light breathability', 'Soft translucent fall', 'Boutique favourite'], false, false, 75],
  ['SLTC-TEX-015', 'Twill Suiting Fabric', 'textiles-fabrics', 650, 479, 'mtr', 62, '/images/mens-cloth.jpg', 'Structured diagonal-weave twill suiting material ideal for trousers, blazers, coats, and smart formal uniforms.', ['Diagonal twill strength', 'Crease-resistant finish', 'Tailoring-grade body'], false, false, 80],
  ['SLTC-TEX-016', 'Uniform Suiting Roll', 'textiles-fabrics', 290, 215, 'mtr', 210, '/images/polyester.jpg', 'Durable poly-viscose suiting fabric rolled specifically for corporate, hospitality, and institutional uniforms.', ['Long-wear colourfast dye', 'Low pilling performance', 'Consistent lot supply'], false, false, 79],
  ['SLTC-TEX-017', 'Satin Silk Blend Fabric', 'textiles-fabrics', 499, 369, 'mtr', 72, '/images/silk.jpg', 'Smooth glossy satin silk-blend fabric engineered for flowing evening gowns, blouses, and decorative trims.', ['Luminous mirror sheen', 'Silky fluid movement', 'Rich evening tones'], false, false, 85],
  ['SLTC-TEX-018', 'Georgette Fabric', 'textiles-fabrics', 350, 259, 'mtr', 88, '/images/textile.jpg', 'Graceful crepe-textured georgette offering bouncy drape for sarees, dupattas, layered kurtis, and flared dresses.', ['Airy crinkled drape', 'Lightweight occasion fabric', 'Easy pleating'], false, false, 83],
  ['SLTC-TEX-019', 'Chiffon Drape Fabric', 'textiles-fabrics', 320, 229, 'mtr', 92, '/images/salwar.jpg', 'Sheer featherlight chiffon perfect for dupattas, scarves, layered ethnic outfits, and soft blouse sleeves.', ['Sheer ethereal drape', 'Delicate woven handfeel', 'Vibrant dye uptake'], false, false, 76],
  ['SLTC-TEX-020', 'Organza Sheer Fabric', 'textiles-fabrics', 420, 299, 'mtr', 64, '/images/silk.jpg', 'Crisp structured organza fabric crafted for statement sarees, structured sleeves, festive dupattas, and trims.', ['Sculpted sheer body', 'Trending festive texture', 'Pairs with gold borders'], false, false, 84],
  ['SLTC-TEX-021', 'Jacquard Brocade Fabric', 'textiles-fabrics', 799, 579, 'mtr', 41, '/images/gallery-2.jpg', 'Richly woven patterned brocade fabric designed for wedding blouses, ethnic jackets, sherwanis, and festive décor.', ['Woven raised motif', 'Regal occasion appeal', 'Sturdy tailoring base'], false, false, 82],
  ['SLTC-TEX-022', 'Cotton Velvet Fabric', 'textiles-fabrics', 899, 649, 'mtr', 34, '/images/textile.jpg', 'Plush dense-pile velvet with deep matte sheen crafted for luxury blouses, shawls, evening wear, and stage drapes.', ['Velvety plush pile', 'Deep saturated tones', 'Premium festive finish'], false, false, 79],
  ['SLTC-TEX-023', 'Block Printed Cotton Roll', 'textiles-fabrics', 399, 289, 'mtr', 78, '/images/print-fabric.jpg', 'Artisan-inspired printed cotton rolls featuring crisp ethnic repeats ideal for kurtis, shirts, and resort wear.', ['Sharp repeat alignment', 'Soft pre-washed cotton', 'Boutique ready'], false, false, 83],
  ['SLTC-TEX-024', 'Men’s Formal Shirting Cut', 'textiles-fabrics', 699, 499, 'pc', 90, '/images/mens-cloth.jpg', 'Pre-cut 2.25 mtr men’s formal shirting length packaged cleanly for personal tailoring and festive gifting.', ['2.25 mtr tailored cut', 'Gift-ready packaging', 'Smooth formal drape'], false, false, 80],
  ['SLTC-TEX-025', 'Men’s Formal Pant Cut', 'textiles-fabrics', 849, 599, 'pc', 76, '/images/textile-trading.jpg', 'Pre-cut 1.30 mtr formal trouser suiting length offering structured crease retention and smart drape.', ['1.30 mtr standard cut', 'Easy-press finish', 'Office & wedding wear'], false, false, 74],
  ['SLTC-TEX-026', 'Embroidered Net Fabric', 'textiles-fabrics', 699, 499, 'mtr', 39, '/images/salwar.jpg', 'Fine mesh net fabric finished with delicate tonal thread work suitable for lehengas, gowns, and dupattas.', ['Fine breathable mesh', 'Ornate bridal border feel', 'Festive styling'], false, false, 78],
  ['SLTC-TEX-027', 'Cotton Khadi Fabric', 'textiles-fabrics', 380, 279, 'mtr', 66, '/images/about.jpg', 'Crisp, naturally textured khadi cotton fabric suited for minimalist kurtas, Nehru jackets, and tailored shirts.', ['Distinctive organic texture', 'Cool all-season weave', 'Timeless heritage look'], false, false, 76],
  ['SLTC-TEX-028', 'Denim Stretch Fabric', 'textiles-fabrics', 540, 399, 'mtr', 58, '/images/materials.jpg', 'Medium-weight comfort-stretch denim roll ideal for jackets, skirts, casual shirts, and custom fashion pieces.', ['Durable twill structure', 'Comfort stretch recovery', 'Apparel workshop ready'], false, false, 73],

  // ======================== GARMENTS (28) ========================
  ['SLTC-GAR-001', "Men's Casual Shirt", 'garments', 899, 599, 'pc', 64, '/images/mens.jpg', 'Cleanly tailored ready-made men’s casual shirt suitable for everyday smart wear, retail boutiques, and wholesale stock.', ['Smart everyday fit', 'Breathable shirting weave', 'Multi-size stock'], true, true, 93],
  ['SLTC-GAR-002', "Men's T-Shirt", 'garments', 599, 399, 'pc', 112, '/images/casual.jpg', 'Comfortable round-neck men’s T-shirt designed for casual daily wear, retail shelves, and custom branding.', ['Soft knit comfort', 'Clean modern silhouette', 'Custom print compatible'], false, false, 86],
  ['SLTC-GAR-003', "Women's Kurti", 'garments', 799, 549, 'pc', 58, '/images/womens.jpg', 'Contemporary women’s kurti crafted for office wear, festive gatherings, and everyday comfort with neat finishing.', ['Versatile styling', 'Breathable all-day cut', 'Retail & boutique ready'], true, true, 95],
  ['SLTC-GAR-004', "Women's Casual Wear", 'garments', 699, 479, 'pc', 42, '/images/gallery-7.jpg', 'Relaxed and stylish women’s casual wear essentials tailored for effortless everyday dressing across seasons.', ['Easy-to-style silhouette', 'Soft fabric handfeel', 'Curated palettes'], false, false, 82],
  ['SLTC-GAR-005', 'Ladies Fancy Top', 'garments', 849, 579, 'pc', 32, '/images/gallery-12.jpg', 'Statement occasion and smart-casual ladies fancy top featuring refined detailing and elevated boutique styling.', ['Polished occasion finish', 'Easy pairing options', 'Modern boutique appeal'], true, false, 88],
  ['SLTC-GAR-006', 'Ready-Made Garments', 'garments', 750, 499, 'pc', 85, '/images/readymade.jpg', 'Retail-ready folded garment assortment prepared for shop owners, resellers, and bulk commercial buyers.', ['Neat retail packaging', 'Wholesale & single orders', 'Consistent sizing'], false, false, 79],
  ['SLTC-GAR-007', 'Corporate Uniform', 'garments', 599, 399, 'pc', 150, '/images/uniforms.jpg', 'Coordinated collared polo and formal uniform garments tailored for staff teams, showrooms, and offices.', ['Custom logo printing ready', 'Durable workwear build', 'Team bulk ordering'], true, false, 85],
  ['SLTC-GAR-008', 'Promotional T-Shirt', 'garments', 299, 189, 'pc', 300, '/images/tshirts.jpg', 'Bulk-ready promotional cotton and blend T-shirts ideal for brand activations, corporate events, and colleges.', ['Logo printing compatible', 'Cost-effective bulk runs', 'Multiple colours'], false, true, 91],
  ['SLTC-GAR-009', "Men's Formal White Shirt", 'garments', 1099, 749, 'pc', 70, '/images/mens.jpg', 'Crisp classic white formal button-down shirt tailored for corporate offices, interviews, and ceremonial occasions.', ['Structured collar stay', 'Easy-iron finish', 'Classic tailored fit'], false, true, 89],
  ['SLTC-GAR-010', "Men's Polo Collar T-Shirt", 'garments', 799, 529, 'pc', 94, '/images/uniforms.jpg', 'Structured pique-knit polo T-shirt offering smart casual versatility for weekends, golf, and team branding.', ['Breathable pique knit', 'Ribbed collar & cuffs', 'Embroidery & print ready'], false, false, 84],
  ['SLTC-GAR-011', "Men's Linen Blend Shirt", 'garments', 1299, 899, 'pc', 45, '/images/mens.jpg', 'Relaxed long-sleeve linen-cotton shirt designed for breathable comfort in warm coastal Kerala weather.', ['Airy linen-cotton blend', 'Roll-tab sleeve versatility', 'Subtle matte weave'], false, false, 87],
  ['SLTC-GAR-012', "Men's Printed Casual Shirt", 'garments', 949, 649, 'pc', 52, '/images/casual.jpg', 'Subtle micro-print short-sleeve shirt tailored for smart weekend outings and relaxed holiday wardrobes.', ['Crisp motif printing', 'Soft pre-washed feel', 'Regular modern fit'], false, false, 80],
  ['SLTC-GAR-013', "Men's Cotton Kurta", 'garments', 1199, 829, 'pc', 46, '/images/readymade.jpg', 'Classic straight-cut men’s cotton kurta ideal for festive celebrations, temple visits, and family gatherings.', ['Pure cotton comfort', 'Mandarin collar detail', 'Side slit movement'], false, false, 83],
  ['SLTC-GAR-014', "Men's Oversized Graphic Tee", 'garments', 699, 469, 'pc', 80, '/images/tshirts.jpg', 'Relaxed drop-shoulder heavy cotton T-shirt crafted for modern streetwear styling and custom screen printing.', ['Heavyweight jersey knit', 'Relaxed drop shoulder', 'Smooth print surface'], false, false, 78],
  ['SLTC-GAR-015', "Men's Mandarin Collar Shirt", 'garments', 999, 679, 'pc', 55, '/images/mens.jpg', 'Minimalist band-collar shirt delivering clean contemporary sharpness across casual and semi-formal settings.', ['Clean band collar', 'Versatile layering piece', 'Fine button finish'], false, false, 77],
  ['SLTC-GAR-016', "Women's Anarkali Kurti", 'garments', 1499, 999, 'pc', 38, '/images/womens.jpg', 'Flared festive Anarkali kurti crafted with graceful panelling and refined border detailing for celebrations.', ['Flared celebratory drape', 'Soft lined comfort', 'Festive colour story'], true, false, 90],
  ['SLTC-GAR-017', "Women's Straight Cotton Kurti", 'garments', 699, 489, 'pc', 82, '/images/gallery-7.jpg', 'Everyday office-ready straight cotton kurti offering breathable comfort and crisp tailored side slits.', ['All-day cotton wear', 'Neat neckline detailing', 'Pairs with leggings/palazzos'], false, true, 88],
  ['SLTC-GAR-018', "Women's Rayon Tunic", 'garments', 799, 549, 'pc', 60, '/images/gallery-12.jpg', 'Fluid printed rayon tunic designed for effortless pairing with jeans, trousers, or cropped pants.', ['Silky soft rayon fall', 'Easy travel garment', 'Modern sleeve shape'], false, false, 76],
  ['SLTC-GAR-019', "Women's Palazzo Kurta Set", 'garments', 1699, 1199, 'set', 35, '/images/salwar.jpg', 'Coordinated two-piece kurta and wide-leg palazzo set combining comfort and understated occasion elegance.', ['Matching 2-piece set', 'Breathable wide-leg fit', 'Festive & office ready'], true, false, 91],
  ['SLTC-GAR-020', "Women's Ethnic Co-ord Set", 'garments', 1599, 1099, 'set', 40, '/images/womens.jpg', 'Modern printed ethnic co-ord outfit crafted for effortless travel, brunches, and casual celebrations.', ['Trending co-ord silhouette', 'Comfort elastic waist', 'Sharp tonal print'], false, false, 85],
  ['SLTC-GAR-021', "Women's Silk Blend Blouse", 'garments', 999, 699, 'pc', 48, '/images/sarees.jpg', 'Ready-made padded-option silk-blend saree blouse finished with refined golden piping and clean fit.', ['Matches festive sarees', 'Neat stitched finishing', 'Multiple size runs'], false, false, 82],
  ['SLTC-GAR-022', "Women's Loungewear Set", 'garments', 1099, 749, 'set', 50, '/images/readymade.jpg', 'Soft breathable cotton two-piece loungewear set designed for relaxed evenings and comfortable home wear.', ['Soft cotton knit', 'Relaxed breathable cut', 'Gentle elastic trim'], false, false, 74],
  ['SLTC-GAR-023', 'Kids Festive Kurta Set', 'garments', 1199, 799, 'set', 44, '/images/garments.jpg', 'Comfortable cotton festive wear set tailored for kids with soft seams and breathable lining.', ['Skin-friendly soft cotton', 'Easy-dress closures', 'Festive styling'], false, false, 81],
  ['SLTC-GAR-024', 'Kids Casual Cotton Tee', 'garments', 399, 249, 'pc', 95, '/images/tshirts.jpg', 'Play-ready breathable cotton T-shirt designed for durability, easy washing, and bright colour retention.', ['Durable reinforced seams', 'Soft breathable jersey', 'Bulk school/camp ready'], false, false, 73],
  ['SLTC-GAR-025', 'Hospitality Staff Uniform', 'garments', 899, 629, 'pc', 88, '/images/print-uniform.jpg', 'Tailored shirt/apron uniform garments suited for hotels, cafés, salons, and customer-facing teams.', ['Stain-resistant blend', 'Logo branding ready', 'Bulk team sizing'], false, false, 76],
  ['SLTC-GAR-026', 'Industrial Workwear Shirt', 'garments', 799, 559, 'pc', 110, '/images/uniforms.jpg', 'Heavy-duty twill workwear shirt crafted with reinforced pockets for field, warehouse, and workshop teams.', ['Reinforced double stitching', 'Breathable heavy twill', 'Reflective/logo add-on'], false, false, 72],
  ['SLTC-GAR-027', 'Custom Event Hoodie', 'garments', 1199, 849, 'pc', 62, '/images/print-garment.jpg', 'Cozy fleece pullover hoodie engineered for college fests, startup merch, and corporate team giveaways.', ['Soft brushed fleece', 'Front & back print space', 'Ribbed waist & cuffs'], false, false, 84],
  ['SLTC-GAR-028', 'Bulk Marathon Jersey Tee', 'garments', 349, 219, 'pc', 260, '/images/print-tshirt.jpg', 'Lightweight moisture-wicking polyester tee built for marathons, sports days, rallies, and large events.', ['Quick-dry athletic knit', 'Vibrant sublimation ready', 'Volume friendly'], false, false, 79],

  // ======================== FASHION ACCESSORIES (26) ========================
  ['SLTC-ACC-001', 'Fashion Handbag', 'fashion-accessories', 1699, 1199, 'pc', 22, '/images/handbag.jpg', 'Structured matte-black leather-look handbag finished with refined gold clasp hardware and detachable chain strap.', ['Champagne-gold hardware', 'Structured silhouette', 'Hand & shoulder carry'], true, true, 98],
  ['SLTC-ACC-002', 'Ladies Wallet', 'fashion-accessories', 799, 549, 'pc', 34, '/images/wallet.jpg', 'Sleek quilted black zip-around ladies wallet with warm gold-tone trim organizing cards, cash, and coins.', ['Quilted textured exterior', 'Full zip-around security', 'Gift-ready finish'], true, false, 90],
  ['SLTC-ACC-003', 'Fashion Earrings', 'fashion-accessories', 499, 329, 'pair', 46, '/images/earrings.jpg', 'Modern sculptural gold-tone drop earrings accented with delicate pearl details for festive and evening wear.', ['Gold-tone & pearl accent', 'Lightweight comfortable drop', 'Ethnic & modern pairing'], true, true, 92],
  ['SLTC-ACC-004', 'Fashion Necklace', 'fashion-accessories', 899, 599, 'pc', 26, '/images/necklace.jpg', 'Layered gold-tone chain necklace finished with a minimalist polished medallion pendant for timeless elegance.', ['Layered chain styling', 'Polished medallion charm', 'Adjustable clasp'], true, false, 89],
  ['SLTC-ACC-005', 'Hair Accessories', 'fashion-accessories', 399, 249, 'set', 60, '/images/hair-accessories.jpg', 'Curated set featuring satin champagne scrunchies, a minimalist gold-tone claw clip, and pearl hairpins.', ['Satin gentle scrunchies', 'Gold claw clip included', 'Everyday & party styling'], false, false, 84],
  ['SLTC-ACC-006', 'Fashion Bracelet', 'fashion-accessories', 549, 369, 'pc', 7, '/images/bracelet.jpg', 'Minimalist gold-tone cuff and fine chain bracelet duo crafted to elevate watches, bangles, and evening attire.', ['Polished gold-tone sheen', 'Clean stackable shape', 'Ideal for gifting'], false, false, 81],
  ['SLTC-ACC-007', 'Sunglasses', 'fashion-accessories', 999, 649, 'pc', 19, '/images/sunglasses.jpg', 'Classic glossy black acetate-style sunglasses accented with subtle brushed gold temple detailing.', ['Timeless dark silhouette', 'Gold-tone temple accent', 'Balanced lightweight frame'], true, false, 88],
  ['SLTC-ACC-008', 'Structured Tote Bag', 'fashion-accessories', 1999, 1399, 'pc', 20, '/images/handbag.jpg', 'Spacious everyday office tote bag crafted in structured matte finish with interior zip organizer pockets.', ['Laptop & daily carry ready', 'Reinforced dual handles', 'Minimalist gold clasp'], false, true, 91],
  ['SLTC-ACC-009', 'Evening Chain Sling Bag', 'fashion-accessories', 1399, 949, 'pc', 28, '/images/handbag.jpg', 'Compact crossbody evening bag featuring a fine metallic chain strap perfect for parties, dinners, and weddings.', ['Convertible chain strap', 'Magnetic snap closure', 'Compact sleek profile'], false, false, 86],
  ['SLTC-ACC-010', 'Gold Clasp Party Clutch', 'fashion-accessories', 1199, 799, 'pc', 24, '/images/wallet.jpg', 'Elegant handheld clutch wallet accented with subtle gold framing for bridal and evening occasions.', ['Refined slim silhouette', 'Fits phone & cards', 'Occasion favourite'], false, false, 80],
  ['SLTC-ACC-011', 'Slim Card Holder Wallet', 'fashion-accessories', 499, 329, 'pc', 52, '/images/wallet.jpg', 'Ultra-slim everyday card holder with multiple card slots and central cash sleeve for pocket or mini bag carry.', ['Slim minimalist footprint', 'Stitched edge durability', 'Unisex gifting appeal'], false, false, 77],
  ['SLTC-ACC-012', 'Pearl Stud Earrings', 'fashion-accessories', 349, 229, 'pair', 65, '/images/earrings.jpg', 'Classic luminous faux-pearl studs set on delicate gold-tone posts for effortless daily sophistication.', ['Timeless minimalist pearl', 'Comfortable push-back', 'Office & festive ready'], false, false, 83],
  ['SLTC-ACC-013', 'Temple Jhumka Earrings', 'fashion-accessories', 699, 469, 'pair', 38, '/images/earrings.jpg', 'Traditional antique-gold tone jhumka drop earrings styled to complement Kerala sarees and ethnic wear.', ['Heritage gold finish', 'Festive bridal pairing', 'Balanced drop weight'], false, true, 89],
  ['SLTC-ACC-014', 'Sculpted Gold Hoop Earrings', 'fashion-accessories', 449, 299, 'pair', 50, '/images/earrings.jpg', 'Modern chunky hollow gold-tone hoops delivering high visual polish with featherlight ear comfort.', ['Hollow lightweight build', 'Secure hinged clasp', 'Day-to-night staple'], false, false, 82],
  ['SLTC-ACC-015', 'Gold Choker Necklace Set', 'fashion-accessories', 1499, 999, 'set', 18, '/images/necklace.jpg', 'Statement collar choker necklace paired with matching studs crafted for receptions and celebratory attire.', ['Matched necklace & studs', 'Adjustable tassel tie', 'Luxe gold-tone sheen'], false, false, 85],
  ['SLTC-ACC-016', 'Minimal Medallion Pendant', 'fashion-accessories', 649, 429, 'pc', 36, '/images/necklace.jpg', 'Delicate single-strand coin medallion chain designed for effortless solo wear or layered styling.', ['Fine everyday chain', 'Minimal polished pendant', 'Gift-box ready'], false, false, 78],
  ['SLTC-ACC-017', 'Pearl Bridal Hairpin Set', 'fashion-accessories', 329, 219, 'set', 48, '/images/hair-accessories.jpg', 'Set of decorative gold-wire hairpins crowned with lustrous pearl clusters for buns and braided hairstyles.', ['Easy secure grip', 'Bridal & festive styling', 'Lightweight comfort'], false, false, 79],
  ['SLTC-ACC-018', 'Champagne Silk Scrunchie Pack', 'fashion-accessories', 299, 189, 'set', 75, '/images/hair-accessories.jpg', 'Smooth satin-silk hair scrunchies in neutral champagne and black tones engineered to help reduce hair creasing.', ['Gentle snag-free elastic', 'Soft satin sheen', 'Neutral wardrobe shades'], false, false, 81],
  ['SLTC-ACC-019', 'Matte Gold Claw Clip', 'fashion-accessories', 249, 159, 'pc', 90, '/images/hair-accessories.jpg', 'Strong-spring minimalist matte metallic hair claw clip built for secure effortless everyday updos.', ['Firm all-day hold', 'Rounded comfortable teeth', 'Chic minimalist design'], false, false, 86],
  ['SLTC-ACC-020', 'Crystal Charm Bracelet', 'fashion-accessories', 599, 399, 'pc', 30, '/images/bracelet.jpg', 'Fine gold-tone link bracelet adorned with subtle clear crystal accents for delicate wrist sparkle.', ['Refined delicate shine', 'Adjustable extension links', 'Gift-ready piece'], false, false, 75],
  ['SLTC-ACC-021', 'Gold-Tone Bangles Set', 'fashion-accessories', 799, 529, 'set', 32, '/images/bracelet.jpg', 'Stackable slim bangles set with alternating matte brushed and polished gold finishes for ethnic ensembles.', ['Mix of textured finishes', 'Pairs with silk sarees', 'Multi-size availability'], false, false, 84],
  ['SLTC-ACC-022', 'Cat-Eye UV Sunglasses', 'fashion-accessories', 1099, 729, 'pc', 24, '/images/sunglasses.jpg', 'Chic upswept cat-eye frame sunglasses pairing glossy dark lenses with crisp gold hinge accents.', ['Flattering cat-eye profile', 'Protective tinted lenses', 'Includes soft pouch'], false, false, 82],
  ['SLTC-ACC-023', 'Classic Aviator Sunglasses', 'fashion-accessories', 1199, 799, 'pc', 28, '/images/sunglasses.jpg', 'Unisex thin gold-frame aviator sunglasses offering timeless lightweight comfort for daily driving and travel.', ['Thin metallic gold frame', 'Adjustable nose pads', 'Everyday classic style'], false, false, 80],
  ['SLTC-ACC-024', 'Printed Silk Neck Scarf', 'fashion-accessories', 499, 329, 'pc', 44, '/images/silk.jpg', 'Square silky-smooth patterned scarf versatile as a neck tie, handbag accent, or stylish hair wrap.', ['Multi-way styling piece', 'Silky smooth drape', 'Elevated neutral tones'], false, false, 76],
  ['SLTC-ACC-025', 'Gold Buckle Waist Belt', 'fashion-accessories', 699, 449, 'pc', 40, '/images/wallet.jpg', 'Sleek matte-black faux leather dress belt anchored by an understated brushed champagne-gold buckle.', ['Adjustable sizing holes', 'Elevates kurtis & dresses', 'Brushed gold buckle'], false, false, 77],
  ['SLTC-ACC-026', 'Evening Jewelry Gift Box', 'fashion-accessories', 1899, 1299, 'set', 16, '/images/necklace.jpg', 'Curated gift box pairing layered necklace, drop earrings, and minimalist cuff bracelet for special occasions.', ['Complete 3-piece pairing', 'Black & gold gift appeal', 'Wedding/festival gifting'], false, false, 87],

  // ======================== COSMETICS & BEAUTY (26) ========================
  ['SLTC-COS-001', 'Face Cream', 'cosmetics-beauty', 599, 429, 'jar', 40, '/images/face-cream.jpg', 'Everyday moisturizing face cream packaged in a frosted jar with champagne-gold lid for smooth daily skincare.', ['Lightweight creamy texture', 'Everyday hydration routine', 'Travel-friendly jar'], true, true, 93],
  ['SLTC-COS-002', 'Face Wash', 'cosmetics-beauty', 399, 289, 'bottle', 54, '/images/face-wash.jpg', 'Gentle daily facial cleanser presented in a convenient pump dispenser designed to refresh skin cleanly.', ['Convenient pump bottle', 'Daily cleansing essential', 'Smooth soft foam'], false, false, 85],
  ['SLTC-COS-003', 'Lipstick', 'cosmetics-beauty', 549, 379, 'pc', 65, '/images/lipstick.jpg', 'Rich velvety rose-crimson lipstick encased in a sleek matte-black and brushed gold tube for classic glamour.', ['Rich pigmented payoff', 'Matte-black & gold casing', 'Smooth creamy glide'], true, true, 97],
  ['SLTC-COS-004', 'Compact Powder', 'cosmetics-beauty', 449, 319, 'pc', 38, '/images/face-cream.jpg', 'Smooth pressed compact powder for quick touch-ups and balanced matte finish throughout busy days.', ['Travel-ready compact', 'Smooth even matte feel', 'Everyday touch-up'], false, false, 82],
  ['SLTC-COS-005', 'Kajal', 'cosmetics-beauty', 249, 179, 'pc', 90, '/images/beauty-accessories.jpg', 'Deep-black everyday kajal pencil designed for smooth eye definition and versatile traditional or modern looks.', ['Rich deep-black line', 'Smooth glide application', 'Easy everyday wear'], false, true, 90],
  ['SLTC-COS-006', 'Body Lotion', 'cosmetics-beauty', 499, 349, 'bottle', 44, '/images/face-wash.jpg', 'Nourishing everyday body lotion pump bottle crafted for smooth hydration across humid and dry climates.', ['Fast-absorbing daily lotion', 'Easy pump dispenser', 'Soft subtle scent'], false, false, 80],
  ['SLTC-COS-007', 'Beauty Accessories', 'cosmetics-beauty', 699, 479, 'set', 30, '/images/beauty-accessories.jpg', 'Minimalist beauty toolkit including soft gold-ferrule makeup brushes, blending sponge, and rose-gold eyelash curler.', ['Curated vanity essentials', 'Soft blending finishes', 'Gift-ready set'], true, false, 89],
  ['SLTC-COS-008', 'Hydrating Day Moisturizer', 'cosmetics-beauty', 699, 499, 'jar', 36, '/images/face-cream.jpg', 'Silky daytime cream formulated to layer smoothly under sunscreen and everyday makeup without heavy residue.', ['Quick-absorbing comfort', 'Makeup-base friendly', 'Daily morning step'], false, false, 84],
  ['SLTC-COS-009', 'Nourishing Night Cream', 'cosmetics-beauty', 799, 559, 'jar', 28, '/images/face-cream.jpg', 'Rich comforting overnight skincare cream designed to support soft, rested-looking skin by morning.', ['Velvety overnight cushion', 'Moisture-locking texture', 'Frosted glass jar'], false, false, 83],
  ['SLTC-COS-010', 'Brightening Gel Face Wash', 'cosmetics-beauty', 429, 299, 'bottle', 48, '/images/face-wash.jpg', 'Refreshing translucent gel facial wash ideal for humid weather cleansing to lift daily oil and dust.', ['Refreshing gel lather', 'Balanced clean rinse', 'Morning & night use'], false, false, 79],
  ['SLTC-COS-011', 'Gentle Foaming Cleanser', 'cosmetics-beauty', 499, 349, 'bottle', 42, '/images/face-wash.jpg', 'Airy cloud-foam cleanser crafted to leave skin feeling refreshed, supple, and comfortable after washing.', ['Airy soft foam pump', 'Gentle daily cleanse', 'Easy travel cap'], false, false, 77],
  ['SLTC-COS-012', 'Glow Vitamin Serum', 'cosmetics-beauty', 899, 629, 'bottle', 34, '/images/face-wash.jpg', 'Lightweight dropper facial serum formulated to slip seamlessly into morning or evening skincare rituals.', ['Fast-absorbing drops', 'Minimalist sleek bottle', 'Layers with moisturizer'], false, true, 88],
  ['SLTC-COS-013', 'Velvet Matte Liquid Lipstick', 'cosmetics-beauty', 599, 419, 'pc', 56, '/images/lipstick.jpg', 'Long-wear plush liquid matte lip colour crafted to set smoothly without feeling heavy on the lips.', ['Rich single-swipe pigment', 'Precision doe-foot wand', 'Classic curated shades'], true, false, 91],
  ['SLTC-COS-014', 'Satin Cream Lipstick', 'cosmetics-beauty', 499, 349, 'pc', 60, '/images/lipstick.jpg', 'Comfortable hydrating satin lipstick delivering luminous everyday colour with smooth cushion feel.', ['Soft luminous satin sheen', 'Buildable pigment', 'Sleek gold bullet'], false, false, 82],
  ['SLTC-COS-015', 'Champagne Shimmer Lip Gloss', 'cosmetics-beauty', 399, 279, 'pc', 52, '/images/lipstick.jpg', 'Non-sticky high-shine lip gloss infused with fine subtle light-reflecting shimmer for effortless polish.', ['Glass-like comfortable shine', 'Wear solo or layered', 'Compact clutch size'], false, false, 85],
  ['SLTC-COS-016', 'Precision Lip Liner Pencil', 'cosmetics-beauty', 279, 199, 'pc', 70, '/images/lipstick.jpg', 'Creamy smooth-gliding lip liner pencil ideal for crisp lip definition and extending lipstick wear.', ['Clean crisp definition', 'Creamy blendable texture', 'Pairs with matte reds'], false, false, 74],
  ['SLTC-COS-017', 'Tinted Nourishing Lip Balm', 'cosmetics-beauty', 249, 169, 'pc', 84, '/images/face-cream.jpg', 'Soft everyday moisturizing lip balm adding a sheer wash of natural tint and lasting comfort.', ['Pocket-ready daily care', 'Sheer flattering tint', 'Soft cushiony feel'], false, false, 80],
  ['SLTC-COS-018', 'Silk Liquid Foundation', 'cosmetics-beauty', 799, 569, 'bottle', 32, '/images/face-wash.jpg', 'Buildable medium-coverage liquid foundation designed to blend smoothly for natural radiant skin finish.', ['Natural satin finish', 'Buildable even coverage', 'Pump-controlled dose'], false, false, 86],
  ['SLTC-COS-019', 'Daily BB Radiance Cream', 'cosmetics-beauty', 499, 359, 'tube', 46, '/images/face-cream.jpg', 'All-in-one lightweight skin tint cream offering effortless everyday sheer coverage and fresh glow.', ['Quick 1-step base', 'Lightweight breathable feel', 'Everyday office ready'], false, false, 78],
  ['SLTC-COS-020', 'Translucent Setting Powder', 'cosmetics-beauty', 549, 389, 'jar', 34, '/images/face-cream.jpg', 'Finely milled loose setting powder designed to soften shine and lock liquid foundation neatly in place.', ['Feather-fine silk powder', 'Soft-focus matte finish', 'Zero heavy cast look'], false, false, 76],
  ['SLTC-COS-021', 'Waterproof Liquid Eyeliner', 'cosmetics-beauty', 349, 249, 'pc', 68, '/images/beauty-accessories.jpg', 'Fine-tip intense black liquid eyeliner tailored for crisp classic lines and winged eye definition.', ['Precision fine tip', 'Deep jet-black pigment', 'Long-wear finish'], false, false, 87],
  ['SLTC-COS-022', 'Volume Lift Mascara', 'cosmetics-beauty', 499, 349, 'pc', 45, '/images/beauty-accessories.jpg', 'Deep-black thickening mascara wand sculpted to separate, lift, and frame lashes cleanly.', ['Clump-free separation', 'Deep black definition', 'Easy evening removal'], false, false, 84],
  ['SLTC-COS-023', 'Retractable Eyebrow Pencil', 'cosmetics-beauty', 299, 209, 'pc', 62, '/images/beauty-accessories.jpg', 'Dual-ended slim brow pencil and spoolie brush for natural hair-like shaping and quick grooming.', ['Slim precision tip', 'Built-in blending spoolie', 'Smooth natural finish'], false, false, 75],
  ['SLTC-COS-024', 'Whipped Shea Body Butter', 'cosmetics-beauty', 599, 419, 'jar', 30, '/images/face-cream.jpg', 'Indulgent thick body butter cream designed to pamper elbows, knees, and dry skin with rich comfort.', ['Rich cushioned moisture', 'Spa-like daily ritual', 'Frosted vanity jar'], false, false, 79],
  ['SLTC-COS-025', 'Gold Ferrule Brush Set (5 pc)', 'cosmetics-beauty', 899, 599, 'set', 28, '/images/beauty-accessories.jpg', 'Five-piece cruelty-free synthetic makeup brush collection with soft bristles and weighted champagne-gold handles.', ['5 face & eye brushes', 'Ultra-soft dense bristles', 'Travel roll friendly'], false, true, 90],
  ['SLTC-COS-026', 'Soft Teardrop Blender Duo', 'cosmetics-beauty', 349, 229, 'set', 72, '/images/beauty-accessories.jpg', 'Latex-free plush teardrop beauty sponges shaped to effortlessly buff foundation, concealer, and cream blush.', ['Damp or dry blending', 'Precision pointed tip', 'Set of 2 sponges'], false, false, 81],
];

export const DEFAULT_PRODUCTS: Product[] = [...CATALOG_SEEDS, ...TRENDING_SEEDS].map((tuple, idx) =>
  buildProduct(tuple, idx)
);
