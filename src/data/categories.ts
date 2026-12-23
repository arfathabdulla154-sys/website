import { Category } from '../types';

export const DEFAULT_CATEGORIES: Category[] = [
  {
    slug: 'textiles-fabrics',
    name: 'Textiles & Fabrics',
    shortName: 'Textiles',
    route: '/textiles-fabrics',
    eyebrow: 'Division 01',
    description:
      'Quality cotton, premium cotton, polyester, printed, rayon, silk, linen, georgette, organza, and brocade fabrics for wholesale, retail, and tailoring.',
    image: '/images/silk.jpg',
    accentLabel: '28 Fabric Lines',
  },
  {
    slug: 'garments',
    name: 'Garments',
    shortName: 'Garments',
    route: '/garments',
    eyebrow: 'Division 02',
    description:
      'Ready-to-wear shirts, T-shirts, women’s kurtis, ethnic sets, fancy tops, kids wear, corporate uniforms, and promotional apparel.',
    image: '/images/garments.jpg',
    accentLabel: '28 Apparel Styles',
  },
  {
    slug: 'fashion-accessories',
    name: 'Fashion Accessories',
    shortName: 'Accessories',
    route: '/fashion-accessories',
    eyebrow: 'Division 03',
    description:
      'Curated handbags, totes, wallets, drop & jhumka earrings, layered necklaces, hair accessories, bracelets, bangles, and sunglasses.',
    image: '/images/handbag.jpg',
    accentLabel: '26 Curated Pieces',
  },
  {
    slug: 'cosmetics-beauty',
    name: 'Cosmetics & Beauty',
    shortName: 'Cosmetics',
    route: '/cosmetics-beauty',
    eyebrow: 'Division 04',
    description:
      'Everyday skincare, serums, matte & satin lip colours, eye essentials, compact powder, foundations, body care, and beauty tools.',
    image: '/images/lipstick.jpg',
    accentLabel: '26 Beauty Essentials',
  },
];
