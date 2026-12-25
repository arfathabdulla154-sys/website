import { Category } from '../types';

export const DEFAULT_CATEGORIES: Category[] = [
  {
    slug: 'textiles-fabrics',
    name: 'Textiles & Fabrics',
    shortName: 'Textiles',
    route: '/textiles-fabrics',
    eyebrow: 'Division 01',
    description:
      'Quality cotton, silk, Kerala kasavu, linen, georgette, organza, brocade, rayon, poplin, chiffon, velvet, and printed fabrics for retail and wholesale.',
    image: '/images/silk.jpg',
    accentLabel: '78 Fabric Lines',
  },
  {
    slug: 'garments',
    name: 'Garments',
    shortName: 'Garments',
    route: '/garments',
    eyebrow: 'Division 02',
    description:
      'Trending shirts, kurtis, co-ord sets, ethnic wear, sarees, fancy tops, kids wear, hoodies, corporate uniforms, and promotional apparel.',
    image: '/images/garments.jpg',
    accentLabel: '78 Apparel Styles',
  },
  {
    slug: 'fashion-accessories',
    name: 'Fashion Accessories',
    shortName: 'Accessories',
    route: '/fashion-accessories',
    eyebrow: 'Division 03',
    description:
      'Handbags, totes, slings, clutches, wallets, jhumkas, drop earrings, chokers, necklaces, hair accessories, bangles, bracelets, scarves, belts, and sunglasses.',
    image: '/images/handbag.jpg',
    accentLabel: '76 Curated Pieces',
  },
  {
    slug: 'cosmetics-beauty',
    name: 'Cosmetics & Beauty',
    shortName: 'Cosmetics',
    route: '/cosmetics-beauty',
    eyebrow: 'Division 04',
    description:
      'Trending skincare serums, creams, cleansers, matte & satin lipsticks, foundations, compacts, kajals, liners, mascaras, body care, and beauty tools.',
    image: '/images/lipstick.jpg',
    accentLabel: '76 Beauty Essentials',
  },
];
