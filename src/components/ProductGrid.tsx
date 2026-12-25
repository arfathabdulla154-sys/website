import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { calcDiscountPercent, formatINR } from '../lib/format';
import { CategorySlug } from '../types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  lockedCategory?: CategorySlug;
  showCategoryFilter?: boolean;
}

type SortKey = 'featured' | 'popularity' | 'price_asc' | 'price_desc' | 'discount';

const COLLECTION_TAGS: Array<{ id: string; label: string; keywords: string[] }> = [
  { id: 'all', label: 'All Collections', keywords: [] },
  { id: 'gents', label: 'Gents', keywords: ["men's", 'men’s', 'men ', 'mens ', 'boys ', 'suit', 'blazer', 'shirting', 'polo', 'chino', 'kurta', 'nehru', 'sherwani', 'mundu'] },
  { id: 'ladies', label: 'Ladies', keywords: ["women's", 'women’s', 'ladies', 'girls ', 'kurti', 'saree', 'salwar', 'anarkali', 'sharara', 'palazzo', 'gown', 'maxi', 'midi', 'dupatta', 'blouse', 'pintuck', 'handbag', 'tote', 'sling', 'clutch', 'potli', 'hobo', 'baguette'] },
  { id: 'suits', label: 'Suits & Blazers', keywords: ['suit', 'blazer', 'jacket', 'italian', 'milano', 'sherwani', 'nehru', 'tweed'] },
  { id: 'hoodies', label: 'Hoodies & Casual', keywords: ['hoodie', 'sweatshirt', 'bomber', 'windbreaker', 'jogger', 'overshirt', 't-shirt', 'tee', 'track'] },
  { id: 'cotton-linen', label: 'Cotton & Linen', keywords: ['cotton', 'linen', 'handloom', 'poplin', 'herringbone', 'khadi', 'mulmul', 'oxford', 'seersucker', 'canvas'] },
  { id: 'bags', label: 'Bags & Wallets', keywords: ['handbag', 'tote', 'sling', 'clutch', 'wallet', 'bag', 'backpack', 'duffle', 'satchel', 'pouch', 'potli', 'briefcase', 'minaudiere'] },
  { id: 'jewelry', label: 'Jewelry & Hair', keywords: ['earring', 'jhumka', 'chandbali', 'necklace', 'mala', 'choker', 'bangle', 'bracelet', 'anklet', 'ring', 'watch', 'hair', 'scrunchie', 'sunglasses', 'shade'] },
  { id: 'cosmetics', label: 'Cosmetics', keywords: ['cream', 'face wash', 'cleanser', 'serum', 'sunscreen', 'lipstick', 'lip ', 'foundation', 'concealer', 'blush', 'highlighter', 'compact', 'powder', 'kajal', 'eyeliner', 'mascara', 'brow', 'perfume', 'mist', 'lotion', 'butter', 'scrub', 'brush', 'mirror', 'mask'] },
];

export function ProductGrid({ lockedCategory, showCategoryFilter = true }: ProductGridProps) {
  const { products, categories } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const initialCat = lockedCategory || (searchParams.get('category') as CategorySlug | 'all') || 'all';

  const [query, setQuery] = useState(initialQ);
  const [category, setCategory] = useState<CategorySlug | 'all'>(initialCat);
  const [collectionTag, setCollectionTag] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(2500);
  const [sortBy, setSortBy] = useState<SortKey>('featured');
  const [visibleCount, setVisibleCount] = useState<number>(24);

  useEffect(() => {
    setVisibleCount(24);
  }, [query, category, collectionTag, maxPrice, sortBy]);

  useEffect(() => {
    if (lockedCategory) {
      setCategory(lockedCategory);
      return;
    }
    const qParam = searchParams.get('q');
    if (qParam !== null) setQuery(qParam);
  }, [lockedCategory, searchParams]);

  const ceilingPrice = useMemo(() => {
    const highest = Math.max(...products.map((p) => p.offerPrice), 2000);
    return Math.ceil(highest / 500) * 500;
  }, [products]);

  useEffect(() => {
    setMaxPrice(ceilingPrice);
  }, [ceilingPrice]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const activeTag = COLLECTION_TAGS.find((t) => t.id === collectionTag);
    const list = products.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (p.offerPrice > maxPrice) return false;
      const hay = `${p.name} ${p.description} ${p.sku} ${p.category}`.toLowerCase();
      if (activeTag && activeTag.keywords.length > 0) {
        if (!activeTag.keywords.some((kw) => hay.includes(kw))) return false;
      }
      if (q && !hay.includes(q)) return false;
      return true;
    });

    switch (sortBy) {
      case 'popularity':
        return [...list].sort((a, b) => b.popularity - a.popularity);
      case 'price_asc':
        return [...list].sort((a, b) => a.offerPrice - b.offerPrice);
      case 'price_desc':
        return [...list].sort((a, b) => b.offerPrice - a.offerPrice);
      case 'discount':
        return [...list].sort(
          (a, b) =>
            calcDiscountPercent(b.originalPrice, b.offerPrice) -
            calcDiscountPercent(a.originalPrice, a.offerPrice)
        );
      default:
        return [...list].sort((a, b) => Number(b.featured) - Number(a.featured) || b.popularity - a.popularity);
    }
  }, [products, category, collectionTag, maxPrice, query, sortBy]);

  const resetFilters = () => {
    setQuery('');
    setCollectionTag('all');
    if (!lockedCategory) setCategory('all');
    setMaxPrice(ceilingPrice);
    setSortBy('featured');
    if (!lockedCategory) setSearchParams({});
  };

  return (
    <div className="space-y-8">
      {/* Filter Controls Toolbar */}
      <div className="bg-white border border-matte/10 rounded-sm p-4 sm:p-6 shadow-card space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          {/* Search */}
          <div className="md:col-span-5">
            <label htmlFor="catalog-search" className="block font-nav text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/70 mb-1.5">
              Search Catalogue
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-charcoal/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="catalog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by product name, fabric, SKU..."
                className="input-lux pl-10"
              />
            </div>
          </div>

          {/* Max Price */}
          <div className="md:col-span-4">
            <div className="flex items-center justify-between font-nav text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/70 mb-2">
              <label htmlFor="price-filter" className="flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-gold-luxury" />
                Max Price
              </label>
              <span className="text-matte">{formatINR(maxPrice)}</span>
            </div>
            <input
              id="price-filter"
              type="range"
              min={100}
              max={ceilingPrice}
              step={50}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-gold-luxury cursor-pointer"
            />
          </div>

          {/* Sort */}
          <div className="md:col-span-3">
            <label htmlFor="sort-filter" className="block font-nav text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/70 mb-1.5">
              Sort By
            </label>
            <select
              id="sort-filter"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="input-lux cursor-pointer"
            >
              <option value="featured">Featured First</option>
              <option value="popularity">Popularity</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="discount">Highest Discount</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        {showCategoryFilter && !lockedCategory && (
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-matte/10">
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={`px-3.5 py-1.5 rounded-sm font-nav text-[11px] uppercase tracking-[0.14em] border transition-colors ${
                category === 'all'
                  ? 'bg-matte text-gold border-matte'
                  : 'bg-transparent text-charcoal border-matte/15 hover:border-gold'
              }`}
            >
              All ({products.length})
            </button>
            {categories.map((cat) => {
              const count = products.filter((p) => p.category === cat.slug).length;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setCategory(cat.slug)}
                  className={`px-3.5 py-1.5 rounded-sm font-nav text-[11px] uppercase tracking-[0.14em] border transition-colors ${
                    category === cat.slug
                      ? 'bg-matte text-gold border-matte'
                      : 'bg-transparent text-charcoal border-matte/15 hover:border-gold'
                  }`}
                >
                  {cat.shortName} ({count})
                </button>
              );
            })}
          </div>
        )}
        {/* Collection Quick-Filter Pills */}
        {!lockedCategory && (
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-matte/10">
            <span className="font-nav text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal/55 mr-1">
              Collection:
            </span>
            {COLLECTION_TAGS.map((tag) => (
              <button
                key={tag.id}
                type="button"
                onClick={() => setCollectionTag(tag.id)}
                className={`px-3 py-1 rounded-sm font-nav text-[10px] uppercase tracking-[0.12em] border transition-colors ${
                  collectionTag === tag.id
                    ? 'bg-gold text-matte border-gold font-semibold'
                    : 'bg-beige/40 text-charcoal/80 border-matte/10 hover:border-gold'
                }`}
              >
                {tag.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-charcoal/70">
          Showing <strong className="text-matte">{filtered.length}</strong> product
          {filtered.length === 1 ? '' : 's'}
        </p>
        {(query || collectionTag !== 'all' || maxPrice < ceilingPrice || (!lockedCategory && category !== 'all')) && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 font-nav text-[11px] uppercase tracking-[0.14em] text-matte hover:text-gold-luxury"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Filters
          </button>
        )}
      </div>

      {/* Product Grid */}
      {filtered.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.slice(0, visibleCount).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {visibleCount < filtered.length && (
            <div className="text-center pt-4 space-y-2">
              <p className="text-xs text-charcoal/60">
                Showing {Math.min(visibleCount, filtered.length)} of {filtered.length} products
              </p>
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 24)}
                className="btn-gold"
              >
                Load More Products ({filtered.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-16 px-4 bg-white border border-matte/10 rounded-sm">
          <p className="font-heading font-semibold text-lg text-matte">No products matched your filter</p>
          <p className="text-sm text-charcoal/65 mt-2">
            Try widening your price range or clearing your search keywords.
          </p>
          <button type="button" onClick={resetFilters} className="btn-gold mt-5">
            View All Products
          </button>
        </div>
      )}
    </div>
  );
}
