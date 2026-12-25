import { Category } from '../types';

export const DEFAULT_CATEGORIES: Category[] = [
  {
    slug: 'textiles-fabrics',
    name: 'Textiles & Fabrics',
    shortName: 'Textiles',
    route: '/textiles-fabrics',
    eyebrow: 'Division 01',
    description:
      'Cotton, premium linen, polyester, rayon, pure silk, salwar dress material, designer sarees, georgette, satin silk-blend, and printed fabrics.',
    image: '/images/silk.jpg',
    accentLabel: '15 Fabric Lines',
  },
  {
    slug: 'garments',
    name: 'Garments',
    shortName: 'Garments',
    route: '/garments',
    eyebrow: 'Division 02',
    description:
      'Gents & Ladies collections — Italian-style tailored suits, formal blazers, shirts, oversized hoodies, kurtis, linen tops, festive wear & corporate uniforms.',
    image: '/images/garments.jpg',
    accentLabel: '19 Apparel Models',
  },
  {
    slug: 'fashion-accessories',
    name: 'Fashion Accessories',
    shortName: 'Accessories',
    route: '/fashion-accessories',
    eyebrow: 'Division 03',
    description:
      'Curated handbags, cognac office totes, ivory chain slings, gold box clutches, quilted wallets, festive bangles, earrings, necklaces, hair sets & sunglasses.',
    image: '/images/handbag.jpg',
    accentLabel: '11 Accessories & Bags',
  },
  {
    slug: 'cosmetics-beauty',
    name: 'Cosmetics & Beauty',
    shortName: 'Cosmetics',
    route: '/cosmetics-beauty',
    eyebrow: 'Division 04',
    description:
      'Everyday skincare & makeup — face cream, foaming cleanser, amber glow vitamin serum, rose-crimson lipstick, compact powder, kajal, body lotion & brush set.',
    image: '/images/lipstick.jpg',
    accentLabel: '8 Beauty Essentials',
  },
];
