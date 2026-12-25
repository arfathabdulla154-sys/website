import { Category } from '../types';

export const DEFAULT_CATEGORIES: Category[] = [
  {
    slug: 'textiles-fabrics',
    name: 'Textiles & Fabrics',
    shortName: 'Textiles',
    route: '/textiles-fabrics',
    eyebrow: 'Division 01',
    description:
      'Cotton, premium linen, Italian-style wool suiting, silk, Kerala kasavu, set mundu, organza, georgette, brocade, chikankari, and printed fabric collections.',
    image: '/images/silk.jpg',
    accentLabel: '75 Fabric Lines',
  },
  {
    slug: 'garments',
    name: 'Garments',
    shortName: 'Garments',
    route: '/garments',
    eyebrow: 'Division 02',
    description:
      'Gents & Ladies collections — Italian-style tailored suits, blazers, linen & cotton shirts, hoodies, sweatshirts, kurtis, Anarkali gowns, co-ords, kids wear & uniforms.',
    image: '/images/garments.jpg',
    accentLabel: '95 Apparel Models',
  },
  {
    slug: 'fashion-accessories',
    name: 'Fashion Accessories',
    shortName: 'Accessories',
    route: '/fashion-accessories',
    eyebrow: 'Division 03',
    description:
      '20+ bag & wallet models — handbags, totes, slings, clutches, bucket bags, hobo bags, backpacks, duffles, wallets — plus jewelry, hair accessories & sunglasses.',
    image: '/images/handbag.jpg',
    accentLabel: '75 Accessories & Bags',
  },
  {
    slug: 'cosmetics-beauty',
    name: 'Cosmetics & Beauty',
    shortName: 'Cosmetics',
    route: '/cosmetics-beauty',
    eyebrow: 'Division 04',
    description:
      'Full beauty lineup — serums, SPF 50 sunscreens, creams, cleansers, lipsticks, lip oils, foundations, compacts, kajal, liners, perfumes, body care & tools.',
    image: '/images/lipstick.jpg',
    accentLabel: '75 Beauty Essentials',
  },
];
