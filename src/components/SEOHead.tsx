import { useEffect } from 'react';
import { Product } from '@/types/product';

interface SEOHeadProps {
  product: Product;
}

export function SEOHead({ product }: SEOHeadProps) {
  useEffect(() => {
    // Update document title
    document.title = product.seo.title;

    // Update meta tags
    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`) as HTMLMetaElement;

      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }

      element.content = content;
    };

    // Standard meta tags
    updateMetaTag('description', product.seo.description);
    updateMetaTag('keywords', product.seo.keywords.join(', '));

    // Open Graph
    updateMetaTag('og:title', product.seo.title, true);
    updateMetaTag('og:description', product.seo.description, true);
    updateMetaTag('og:image', product.seo.ogImage, true);
    updateMetaTag('og:type', 'product', true);
    updateMetaTag('og:url', window.location.href, true);

    // Twitter Card
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', product.seo.title);
    updateMetaTag('twitter:description', product.seo.description);
    updateMetaTag('twitter:image', product.seo.ogImage);

    // Product specific
    updateMetaTag('product:price:amount', product.price.amount.toString(), true);
    updateMetaTag('product:price:currency', product.price.currency, true);

    // Schema.org JSON-LD
    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.id = 'product-schema';

    const schema = {
      '@context': 'https://schema.org/',
      '@type': 'Product',
      name: product.seo.schema.name,
      description: product.seo.schema.description,
      image: product.seo.schema.image,
      brand: product.seo.schema.brand,
      offers: {
        '@type': 'Offer',
        url: window.location.href,
        priceCurrency: product.seo.schema.offers.priceCurrency,
        price: product.seo.schema.offers.price,
        availability: 'https://schema.org/InStock',
        seller: {
          '@type': 'Organization',
          name: product.seo.schema.brand.name,
        },
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        reviewCount: '2547',
        bestRating: '5',
        worstRating: '1',
      },
      review: product.reviews.slice(0, 5).map((review) => ({
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: review.author,
        },
        datePublished: review.date,
        reviewRating: {
          '@type': 'Rating',
          ratingValue: review.rating,
          bestRating: '5',
          worstRating: '1',
        },
        reviewBody: review.content,
      })),
    };

    schemaScript.textContent = JSON.stringify(schema);

    // Remove old schema if exists
    const oldSchema = document.getElementById('product-schema');
    if (oldSchema) {
      oldSchema.remove();
    }

    document.head.appendChild(schemaScript);

    // Cleanup function
    return () => {
      // Optional: remove schema on unmount
      const script = document.getElementById('product-schema');
      if (script) {
        script.remove();
      }
    };
  }, [product]);

  return null;
}
