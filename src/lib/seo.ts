import { SITE } from '../config/site';
import { Product } from '../types';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE.domain}${item.url}`,
    })),
  };
}

/**
 * Product structured data using actual catalog values only.
 * Intentionally omits ratings, reviews, or fake certifications.
 */
export function buildProductSchema(product: Product): Record<string, unknown> {
  const schemaAvailability =
    product.availability === 'out_of_stock'
      ? 'https://schema.org/OutOfStock'
      : product.availability === 'low_stock'
        ? 'https://schema.org/LimitedAvailability'
        : 'https://schema.org/InStock';

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.sku,
    description: product.description,
    image: product.image.startsWith('http') ? product.image : `${SITE.domain}${product.image}`,
    brand: {
      '@type': 'Brand',
      name: product.brand || SITE.name,
    },
    offers: {
      '@type': 'Offer',
      url: `${SITE.domain}/products/${product.slug}`,
      priceCurrency: SITE.currency,
      price: product.offerPrice,
      availability: schemaAvailability,
      seller: {
        '@type': 'Organization',
        name: SITE.name,
      },
    },
  };

  if (product.gtin) {
    schema.gtin = product.gtin;
  }

  return schema;
}
