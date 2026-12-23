import { useEffect } from 'react';
import { SITE } from '../config/site';
import { trackPageView } from '../lib/analytics';

interface SEOProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
  schemas?: Array<Record<string, unknown>>;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SEO({ title, description, path, image, noIndex, schemas }: SEOProps) {
  useEffect(() => {
    const fullTitle = title.includes(SITE.name) ? title : `${title} | ${SITE.name}`;
    const canonicalUrl = `${SITE.domain}${path === '/' ? '/' : path}`;
    const ogImage = image
      ? image.startsWith('http')
        ? image
        : `${SITE.domain}${image}`
      : SITE.defaultOgImage;

    document.title = fullTitle;
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', ogImage);

    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', ogImage);

    if (SITE.integrations.gscVerification) {
      setMetaTag('name', 'google-site-verification', SITE.integrations.gscVerification);
    }

    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = canonicalUrl;

    // Route-specific JSON-LD structured data cleanup & injection
    document
      .querySelectorAll('script[data-route-schema="true"]')
      .forEach((node) => node.remove());

    if (schemas && schemas.length > 0) {
      schemas.forEach((schema) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.dataset.routeSchema = 'true';
        script.textContent = JSON.stringify(schema);
        document.head.appendChild(script);
      });
    }

    trackPageView(path, fullTitle);
  }, [title, description, path, image, noIndex, schemas]);

  return null;
}
