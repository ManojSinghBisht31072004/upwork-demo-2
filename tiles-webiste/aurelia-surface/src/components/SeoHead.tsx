import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BRAND_INFO } from '@/data/brand';
import { useLocale } from '@/context/LocaleContext';
import { trackDemoPageView } from '@/utils/analytics';

interface SeoHeadProps {
  title: string;
  description: string;
  ogType?: 'website' | 'article' | 'product';
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  ogType = 'website',
  structuredData,
}: SeoHeadProps) {
  const location = useLocation();
  const { language } = useLocale();

  useEffect(() => {
    const fullTitle = title.includes(BRAND_INFO.name)
      ? title
      : `${title} | ${BRAND_INFO.name}`;
    document.title = fullTitle;
    document.documentElement.lang = language.toLowerCase();

    const canonicalUrl = `${window.location.origin}${location.pathname}`;

    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:site_name', BRAND_INFO.name);
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Clean previous route-level JSON-LD scripts
    document
      .querySelectorAll('script[data-aurelia-jsonld="true"]')
      .forEach((node) => node.remove());

    const baseOrganization = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: BRAND_INFO.name,
      description: BRAND_INFO.shortDescription,
      url: window.location.origin,
      email: BRAND_INFO.demoEmail,
      telephone: BRAND_INFO.demoPhone,
    };

    const baseWebsite = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: BRAND_INFO.name,
      url: window.location.origin,
    };

    const schemas: Record<string, unknown>[] = [baseOrganization, baseWebsite];
    if (structuredData) {
      if (Array.isArray(structuredData)) {
        schemas.push(...structuredData);
      } else {
        schemas.push(structuredData);
      }
    }

    schemas.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-aurelia-jsonld', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });

    trackDemoPageView(location.pathname, fullTitle);
  }, [title, description, ogType, structuredData, location.pathname, language]);

  return null;
}
