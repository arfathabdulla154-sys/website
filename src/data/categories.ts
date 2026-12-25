import { Category } from '../types';

export const DEFAULT_CATEGORIES: Category[] = [
  {
    slug: 'textiles-fabrics',
    name: 'Textiles & Fabrics',
    shortName: 'Textiles',
    route: '/textiles-fabrics',
    eyebrow: 'Division 01',
    description:
      'Distinct cotton, silk, linen, herringbone, georgette, satin, salwar sets, sarees, and tailoring trim fabrics — every item photographed individually.',
    image: '/images/silk.jpg',
    accentLabel: '15 Unique Fabrics',
  },
  {
    slug: 'garments',
    name: 'Garments',
    shortName: 'Garments',
    route: '/garments',
    eyebrow: 'Division 02',
    description:
      'Curated men’s shirts, formal blazers, women’s kurtis, pintuck tops, polos, event tees, uniforms, and custom printed merchandise.',
    image: '/images/garments.jpg',
    accentLabel: '17 Unique Styles',
  },
  {
    slug: 'fashion-accessories',
    name: 'Fashion Accessories',
    shortName: 'Accessories',
    route: '/fashion-accessories',
    eyebrow: 'Division 03',
    description:
      'Distinct handbags, cognac tote, ivory quilted sling, champagne gold box clutch, wallet, earrings, necklace, bangles, bracelet, hair set, and sunglasses.',
    image: '/images/handbag.jpg',
    accentLabel: '11 Unique Pieces',
  },
  {
    slug: 'cosmetics-beauty',
    name: 'Cosmetics & Beauty',
    shortName: 'Cosmetics',
    route: '/cosmetics-beauty',
    eyebrow: 'Division 04',
    description:
      'Individually photographed face cream, foaming face wash, amber glow serum, velvet lipstick, compact powder, kajal pencil, body lotion, and brush kit.',
    image: '/images/lipstick.jpg',
    accentLabel: '8 Unique Essentials',
  },
];
