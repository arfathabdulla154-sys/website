import { Category } from '../types';

export const DEFAULT_CATEGORIES: Category[] = [
  {
    slug: 'textiles-fabrics',
    name: 'Textiles & Fabrics',
    shortName: 'Textiles',
    route: '/textiles-fabrics',
    eyebrow: 'Division 01',
    description:
      'Quality cotton, premium cotton, polyester, printed, rayon, and silk fabrics for wholesale, retail, and tailoring requirements.',
    image: '/images/silk.jpg',
    accentLabel: '6 Fabric Lines',
  },
  {
    slug: 'garments',
    name: 'Garments',
    shortName: 'Garments',
    route: '/garments',
    eyebrow: 'Division 02',
    description:
      'Ready-to-wear shirts, T-shirts, women’s kurtis, casual wear, fancy tops, corporate uniforms, and promotional apparel.',
    image: '/images/garments.jpg',
    accentLabel: '8 Apparel Styles',
  },
  {
    slug: 'fashion-accessories',
    name: 'Fashion Accessories',
    shortName: 'Accessories',
    route: '/fashion-accessories',
    eyebrow: 'Division 03',
    description:
      'Curated handbags, quilted wallets, drop earrings, layered necklaces, hair accessories, bracelets, and eyewear.',
    image: '/images/handbag.jpg',
    accentLabel: '7 Curated Pieces',
  },
  {
    slug: 'cosmetics-beauty',
    name: 'Cosmetics & Beauty',
    shortName: 'Cosmetics',
    route: '/cosmetics-beauty',
    eyebrow: 'Division 04',
    description:
      'Everyday skincare, matte lip colours, eye essentials, compact powder, body care, and minimalist beauty tools.',
    image: '/images/lipstick.jpg',
    accentLabel: '7 Beauty Essentials',
  },
];
