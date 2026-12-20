import { useEffect } from 'react';
import { getSiteConfig } from './content';

interface SeoOptions {
  title?: string;
  description?: string;
  path?: string;
  ogType?: 'website' | 'article' | 'music.album';
  ogImage?: string;
}

function setMetaTag(
  attribute: 'name' | 'property',
  key: string,
  content: string | undefined,
): void {
  const selector = `meta[${attribute}="${key}"]`;
  const existing = document.head.querySelector<HTMLMetaElement>(selector);

  if (!content) {
    if (existing) existing.remove();
    return;
  }

  if (existing) {
    existing.setAttribute('content', content);
  } else {
    const meta = document.createElement('meta');
    meta.setAttribute(attribute, key);
    meta.setAttribute('content', content);
    document.head.appendChild(meta);
  }
}

function setCanonicalLink(url: string | undefined): void {
  const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  if (!url) {
    if (existing) existing.remove();
    return;
  }

  if (existing) {
    existing.setAttribute('href', url);
  } else {
    const link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    link.setAttribute('href', url);
    document.head.appendChild(link);
  }
}

function resolveAbsoluteUrl(baseUrl: string | undefined, path: string | undefined): string | undefined {
  if (!baseUrl || !path) return undefined;
  try {
    return new URL(path, baseUrl).toString();
  } catch {
    return undefined;
  }
}

export function usePageSeo({
  title,
  description,
  path,
  ogType = 'website',
  ogImage,
}: SeoOptions): void {
  useEffect(() => {
    const config = getSiteConfig();
    const pageTitle = title ? `${title} | ${config.siteName}` : `${config.siteName} — Official Website`;
    const pageDescription = description ?? config.siteDescription;

    document.title = pageTitle;

    setMetaTag('name', 'description', pageDescription);
    setMetaTag('property', 'og:site_name', config.siteName);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:title', pageTitle);
    setMetaTag('property', 'og:description', pageDescription);

    const resolvedImage = ogImage
      ? ogImage.startsWith('http')
        ? ogImage
        : resolveAbsoluteUrl(config.siteUrl, ogImage)
      : config.ogImage
        ? config.ogImage.startsWith('http')
          ? config.ogImage
          : resolveAbsoluteUrl(config.siteUrl, config.ogImage)
        : undefined;

    setMetaTag('property', 'og:image', resolvedImage);

    // ドメイン（siteUrl）が設定されている場合のみ canonical / og:url を出力する
    const canonicalUrl = resolveAbsoluteUrl(config.siteUrl, path);
    setCanonicalLink(canonicalUrl);
    setMetaTag('property', 'og:url', canonicalUrl);
  }, [title, description, path, ogType, ogImage]);
}
