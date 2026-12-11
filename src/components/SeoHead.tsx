import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getRouteSeoMetadata } from '../data/seoConfig';

function upsertMetaTag(
  selectorAttr: 'name' | 'property',
  attrValue: string,
  content: string
) {
  let tag = document.head.querySelector<HTMLMetaElement>(
    `meta[${selectorAttr}="${attrValue}"]`
  );
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(selectorAttr, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string) {
  let link = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const origin = window.location.origin;
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const canonicalUrl = `${origin}${normalizedPath}`;
    const seo = getRouteSeoMetadata(normalizedPath, origin);
    const absoluteOgImage = seo.ogImage.startsWith('http')
      ? seo.ogImage
      : `${origin}${seo.ogImage}`;

    document.title = seo.title;

    upsertMetaTag('name', 'description', seo.description);
    upsertMetaTag('name', 'keywords', seo.keywords.join(', '));
    upsertMetaTag(
      'name',
      'robots',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );

    upsertLinkTag('canonical', canonicalUrl);

    // OpenGraph
    upsertMetaTag('property', 'og:type', seo.ogType);
    upsertMetaTag('property', 'og:site_name', 'AXIOZENT');
    upsertMetaTag('property', 'og:locale', 'en_US');
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:title', seo.title);
    upsertMetaTag('property', 'og:description', seo.description);
    upsertMetaTag('property', 'og:image', absoluteOgImage);
    upsertMetaTag('property', 'og:image:alt', seo.ogImageAlt);

    if (seo.ogType === 'article' && seo.articleSection) {
      upsertMetaTag('property', 'article:section', seo.articleSection);
    }
    if (seo.ogType === 'article' && seo.publishedTime) {
      upsertMetaTag('property', 'article:published_time', seo.publishedTime);
    }

    // Twitter / X
    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', seo.title);
    upsertMetaTag('name', 'twitter:description', seo.description);
    upsertMetaTag('name', 'twitter:image', absoluteOgImage);
    upsertMetaTag('name', 'twitter:image:alt', seo.ogImageAlt);

    // Route-level JSON-LD Graph
    const scriptId = 'axiozent-route-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(seo.jsonLd);
  }, [pathname]);

  return null;
}
