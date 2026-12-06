import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface MetaOptions {
  title: string;
  description: string;
  type?: 'website' | 'article';
}

export function useDocumentMeta({ title, description, type = 'website' }: MetaOptions) {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title;

    const updateMetaTag = (selector: string, attribute: string, value: string) => {
      let tag = document.querySelector<HTMLMetaElement>(selector);
      if (!tag) {
        tag = document.createElement('meta');
        const [attrName, attrValue] = attribute.split('=');
        tag.setAttribute(attrName, attrValue);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', value);
    };

    updateMetaTag('meta[name="description"]', 'name=description', description);
    updateMetaTag('meta[property="og:title"]', 'property=og:title', title);
    updateMetaTag('meta[property="og:description"]', 'property=og:description', description);
    updateMetaTag('meta[property="og:type"]', 'property=og:type', type);
    updateMetaTag('meta[name="twitter:title"]', 'name=twitter:title', title);
    updateMetaTag('meta[name="twitter:description"]', 'name=twitter:description', description);

    const canonicalHref = `${window.location.origin}${pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalHref);
    updateMetaTag('meta[property="og:url"]', 'property=og:url', canonicalHref);
  }, [title, description, type, pathname]);
}
