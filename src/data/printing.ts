import { PrintingService } from '../types';

/**
 * NOTE: All prices below are clearly marked DEMO prices for development.
 * Confirm actual rates with the business owner prior to launch.
 */
export const PRINTING_SERVICES: PrintingService[] = [
  {
    id: 'print-promo-tshirt',
    slug: 'promotional-tshirt-printing',
    division: 'promotional',
    title: 'Promotional T-Shirt Printing',
    description:
      'Branded T-shirt printing solutions for corporate campaigns, college events, launches, and promotional drives.',
    demoOriginalPrice: 120,
    demoOfferPrice: 75,
    unit: 'pc',
    image: '/images/print-tshirt.jpg',
    features: ['Single & multi-colour print options', 'Ideal for events & campaigns', 'Bulk quantity flexibility'],
  },
  {
    id: 'print-promo-uniform',
    slug: 'corporate-uniform-printing',
    division: 'promotional',
    title: 'Corporate Uniform Printing',
    description:
      'Sharp logo and name placement on collared polos, office shirts, and team uniforms.',
    demoOriginalPrice: 140,
    demoOfferPrice: 85,
    unit: 'pc',
    image: '/images/print-uniform.jpg',
    features: ['Chest & back logo placement', 'Consistent colour matching', 'Durable wash-friendly finishes'],
  },
  {
    id: 'print-promo-garment',
    slug: 'promotional-garment-printing',
    division: 'promotional',
    title: 'Promotional Garment Printing',
    description:
      'High-visibility garment printing tailored for retail branding, trade shows, and product launches.',
    demoOriginalPrice: 130,
    demoOfferPrice: 80,
    unit: 'pc',
    image: '/images/print-garment.jpg',
    features: ['Custom sizing & placement', 'Suitable for cotton & blends', 'Proof approval before batch'],
  },
  {
    id: 'print-promo-bulk',
    slug: 'bulk-textile-printing',
    division: 'promotional',
    title: 'Bulk Textile Printing',
    description:
      'Cost-effective bulk printing services designed for high-volume institutional and commercial orders.',
    demoOriginalPrice: 95,
    demoOfferPrice: 59,
    unit: 'pc',
    image: '/images/print-bulk.jpg',
    features: ['Volume-based quote structure', 'Reliable batch consistency', 'Dedicated dispatch coordination'],
  },
  {
    id: 'print-custom-fabric',
    slug: 'custom-fabric-printing',
    division: 'custom',
    title: 'Custom Fabric Printing',
    description:
      'Motifs, borders, and bespoke patterns printed directly onto fabric rolls for boutiques and labels.',
    demoOriginalPrice: 220,
    demoOfferPrice: 149,
    unit: 'mtr',
    image: '/images/print-fabric.jpg',
    features: ['Roll-to-roll print planning', 'Cotton, rayon & blend support', 'Sample verification available'],
  },
  {
    id: 'print-custom-design',
    slug: 'custom-textile-designs',
    division: 'custom',
    title: 'Custom Textile Designs',
    description:
      'Print-ready artwork, repeat pattern layouts, and colour separation prepared for your textile line.',
    demoOriginalPrice: 650,
    demoOfferPrice: 399,
    unit: 'design',
    image: '/images/print-design.jpg',
    features: ['Repeat pattern preparation', 'Colourway variations', 'Production-ready file delivery'],
  },
];
