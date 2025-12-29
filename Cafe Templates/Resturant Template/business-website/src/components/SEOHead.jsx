import { useEffect } from 'react';

/**
 * SEO Head Component - Updates document meta tags dynamically
 * For optimal Lighthouse SEO scores
 */
const SEOHead = ({
    title = 'Savoria Restaurant | Fine Dining',
    description = 'Experience exceptional fine dining at Savoria Restaurant.',
    keywords = 'restaurant, fine dining, gourmet',
    canonicalUrl = '',
    ogImage = '/og-image.jpg',
    ogType = 'website',
    noIndex = false,
    structuredData = null,
}) => {
    useEffect(() => {
        // Update title
        document.title = title;

        // Helper to update or create meta tags
        const setMetaTag = (name, content, property = false) => {
            const attr = property ? 'property' : 'name';
            let element = document.querySelector(`meta[${attr}="${name}"]`);
            if (!element) {
                element = document.createElement('meta');
                element.setAttribute(attr, name);
                document.head.appendChild(element);
            }
            element.setAttribute('content', content);
        };

        // Basic SEO Meta Tags
        setMetaTag('description', description);
        setMetaTag('keywords', keywords);

        // Robots
        if (noIndex) {
            setMetaTag('robots', 'noindex, nofollow');
        } else {
            setMetaTag('robots', 'index, follow, max-image-preview:large');
        }

        // Open Graph Tags
        setMetaTag('og:title', title, true);
        setMetaTag('og:description', description, true);
        setMetaTag('og:type', ogType, true);
        setMetaTag('og:image', ogImage, true);
        if (canonicalUrl) {
            setMetaTag('og:url', canonicalUrl, true);
        }

        // Twitter Card Tags
        setMetaTag('twitter:title', title);
        setMetaTag('twitter:description', description);
        setMetaTag('twitter:image', ogImage);

        // Canonical URL
        if (canonicalUrl) {
            let canonical = document.querySelector('link[rel="canonical"]');
            if (!canonical) {
                canonical = document.createElement('link');
                canonical.setAttribute('rel', 'canonical');
                document.head.appendChild(canonical);
            }
            canonical.setAttribute('href', canonicalUrl);
        }

        // Structured Data
        if (structuredData) {
            let script = document.querySelector('script[data-seo-structured]');
            if (!script) {
                script = document.createElement('script');
                script.setAttribute('type', 'application/ld+json');
                script.setAttribute('data-seo-structured', 'true');
                document.head.appendChild(script);
            }
            script.textContent = JSON.stringify(structuredData);
        }
    }, [title, description, keywords, canonicalUrl, ogImage, ogType, noIndex, structuredData]);

    return null;
};

export default SEOHead;

/**
 * Preload critical resources for better LCP
 */
export const preloadResource = (href, as, type = '') => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = href;
    link.as = as;
    if (type) link.type = type;
    document.head.appendChild(link);
};

/**
 * Lazy load images with IntersectionObserver for better performance
 */
export const useLazyLoad = () => {
    useEffect(() => {
        const images = document.querySelectorAll('img[data-src]');

        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px',
            threshold: 0.01
        });

        images.forEach(img => imageObserver.observe(img));

        return () => imageObserver.disconnect();
    }, []);
};
