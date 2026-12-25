import { CategorySlug, Product } from '../types';

const VALID_CATEGORIES = new Set<CategorySlug>([
  'textiles-fabrics',
  'garments',
  'fashion-accessories',
  'cosmetics-beauty',
]);

export const CSV_TEMPLATE = `sku,name,category,originalPrice,offerPrice,unit,stock,image,description,highlights,featured,bestSeller
SLTC-GAR-101,"Italian-Style Tailored Men's Suit",garments,5999,4299,set,15,https://example.com/your-suit-photo.jpg,"Sharp tailored charcoal formal suit jacket and trouser set.","Tailored fit|Breathable blend|Wedding & office ready",true,true
SLTC-GAR-102,"Heavyweight Black Oversized Hoodie",garments,1499,999,pc,40,https://example.com/your-hoodie-photo.jpg,"Soft brushed fleece oversized pullover hoodie.","Heavy cotton fleece|Drop shoulder fit|Custom print ready",false,true
SLTC-ACC-101,"Emerald Leather-Look Bucket Bag",fashion-accessories,1799,1249,pc,20,https://example.com/your-bag-photo.jpg,"Structured drawstring bucket bag with gold hardware.","Gold grommets|Top handle & strap|Unique design",true,false
SLTC-COS-101,"Luxury Amber Eau De Parfum",cosmetics-beauty,1299,899,bottle,30,https://example.com/your-perfume-photo.jpg,"Warm amber-vanilla everyday fragrance mist in 50 ml glass bottle.","50 ml glass bottle|Long-lasting scent|Gift ready",true,false
`;

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

export function exportProductsToCsv(products: Product[]): string {
  const esc = (v: string | number | boolean) => `"${String(v).replace(/"/g, '""')}"`;
  const header =
    'sku,name,category,originalPrice,offerPrice,unit,stock,image,description,highlights,featured,bestSeller';
  const rows = products.map((p) =>
    [
      esc(p.sku),
      esc(p.name),
      esc(p.category),
      p.originalPrice,
      p.offerPrice,
      esc(p.unit),
      p.stock,
      esc(p.image),
      esc(p.description),
      esc(p.highlights.join('|')),
      p.featured,
      p.bestSeller,
    ].join(',')
  );
  return [header, ...rows].join('\n');
}

export function downloadTextFile(filename: string, content: string, mime = 'text/csv;charset=utf-8;') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function parseProductsCsv(
  text: string,
  existingSkus: Set<string>,
  defaultBrand: string
): Array<Omit<Product, 'id' | 'slug' | 'availability' | 'createdAt'>> {
  const lines = text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];

  const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase());
  const idx = (name: string) => headers.indexOf(name.toLowerCase());

  const parsed: Array<Omit<Product, 'id' | 'slug' | 'availability' | 'createdAt'>> = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i]);
    const get = (col: string) => {
      const k = idx(col);
      return k >= 0 ? (cols[k] || '').trim() : '';
    };

    const name = get('name');
    const sku = get('sku') || `SLTC-IMP-${Date.now().toString().slice(-4)}-${i}`;
    if (!name || existingSkus.has(sku)) continue;

    const rawCat = get('category') as CategorySlug;
    const category: CategorySlug = VALID_CATEGORIES.has(rawCat) ? rawCat : 'garments';
    const originalPrice = Math.max(1, Number(get('originalPrice')) || 999);
    const offerPrice = Math.max(1, Number(get('offerPrice')) || originalPrice);
    const stock = Math.max(0, Math.floor(Number(get('stock')) || 10));
    const image = get('image');
    if (!image) continue;

    existingSkus.add(sku);
    parsed.push({
      sku,
      name,
      category,
      originalPrice,
      offerPrice,
      unit: get('unit') || 'pc',
      stock,
      image,
      description: get('description') || `${name} available at ${defaultBrand}.`,
      highlights: get('highlights')
        ? get('highlights')
            .split('|')
            .map((h) => h.trim())
            .filter(Boolean)
        : ['Unique collection item'],
      brand: defaultBrand,
      featured: get('featured').toLowerCase() === 'true',
      bestSeller: get('bestSeller').toLowerCase() === 'true',
      popularity: 80,
      isDemoPrice: false,
    });
  }

  return parsed;
}
