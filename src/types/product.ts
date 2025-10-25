// Product Types - CMS-ready structure
export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: {
    amount: number;
    currency: string;
    compareAt?: number;
  };
  images: {
    hero: string;
    gallery: string[];
  };
  benefits: Benefit[];
  timeline: TimelineStep[];
  ingredients: Ingredient[];
  supplementFacts: SupplementFact[];
  reviews: Review[];
  trustBadges: TrustBadge[];
  seo: SEOData;
  shopify?: {
    productId: string;
    variantId: string;
  };
}

export interface Benefit {
  id: string;
  icon: string; // Icon name from lucide-react
  title: string;
  description: string;
}

export interface TimelineStep {
  id: string;
  time: string; // "Week 1", "Month 1", etc.
  title: string;
  description: string;
  metrics?: {
    label: string;
    value: string;
  }[];
}

export interface Ingredient {
  id: string;
  name: string;
  scientificName?: string;
  amount: string;
  benefits: string[];
  clinicallyStudied?: boolean;
  image?: string;
}

export interface SupplementFact {
  id: string;
  nutrient: string;
  amount: string;
  unit: string;
  dailyValue?: string;
}

export interface Review {
  id: string;
  author: string;
  avatar?: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  verified?: boolean;
}

export interface TrustBadge {
  id: string;
  icon: string;
  label: string;
}

export interface SEOData {
  title: string;
  description: string;
  keywords: string[];
  ogImage: string;
  schema: {
    "@type": string;
    name: string;
    description: string;
    image: string;
    brand: {
      "@type": string;
      name: string;
    };
    offers: {
      "@type": string;
      price: number;
      priceCurrency: string;
    };
  };
}
