/**
 * Centralized brand, contact, domain, and integration configuration.
 * All unconfigured third-party IDs are read from environment variables (.env)
 * so no fake credentials or verification codes are ever hardcoded.
 */
export const SITE = {
  name: 'Shree Lakshmi Textiles & Cosmetics',
  shortName: 'Shree Lakshmi',
  subName: 'Textiles & Cosmetics',
  tagline: 'Quality Textiles. Premium Fashion. Beauty & Lifestyle.',
  established: 2023,
  domain: (import.meta.env.VITE_SITE_URL || 'https://shreelakhsmitex.com').replace(/\/$/, ''),
  phoneDisplay: '+91 7736464652',
  phoneHref: 'tel:+917736464652',
  email: 'info@shreelakhsmitex.com',
  emailHref: 'mailto:info@shreelakhsmitex.com',
  address:
    'TC No. 55, Mariam Plaza, Ground Floor, Vrindavan Lane, Chalai, Thiruvananthapuram – 695036, Kerala, India.',
  addressStructured: {
    streetAddress: 'TC No. 55, Mariam Plaza, Ground Floor, Vrindavan Lane, Chalai',
    addressLocality: 'Thiruvananthapuram',
    addressRegion: 'Kerala',
    postalCode: '695036',
    addressCountry: 'IN',
  },
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Mariam+Plaza+Vrindavan+Lane+Chalai+Thiruvananthapuram+Kerala+695036&output=embed',
  mapsLinkUrl:
    'https://www.google.com/maps/search/?api=1&query=Mariam+Plaza+Vrindavan+Lane+Chalai+Thiruvananthapuram+Kerala+695036',
  logoMark: '/images/logo-mark.png',
  defaultOgImage: 'https://shreelakhsmitex.com/images/hero-luxury.jpg',
  currency: 'INR',
  currencySymbol: '₹',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '/api',
  codEnabledDefault: import.meta.env.VITE_ENABLE_COD !== 'false',
  integrations: {
    gtmId: import.meta.env.VITE_GTM_ID || '',
    ga4Id: import.meta.env.VITE_GA4_MEASUREMENT_ID || '',
    gscVerification: import.meta.env.VITE_GSC_VERIFICATION || '',
    googleAdsId: import.meta.env.VITE_GOOGLE_ADS_ID || '',
    googleAdsPurchaseLabel: import.meta.env.VITE_GOOGLE_ADS_PURCHASE_LABEL || '',
    googleAdsLeadLabel: import.meta.env.VITE_GOOGLE_ADS_LEAD_LABEL || '',
    googleAdsPhoneLabel: import.meta.env.VITE_GOOGLE_ADS_PHONE_LABEL || '',
    turnstileSiteKey: import.meta.env.VITE_TURNSTILE_SITE_KEY || '',
    razorpayKeyId: import.meta.env.VITE_RAZORPAY_KEY_ID || '',
  },
  categoriesSummary: [
    'Textile and Garments Trading',
    'Promotional Textile Printing Works',
    'Fashion Accessories',
    'Cosmetics and Beauty Products',
  ],
} as const;
