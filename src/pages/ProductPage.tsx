import { useState } from 'react';
import { HeroPDP } from '@/components/pdp/HeroPDP';
import { BenefitGrid } from '@/components/pdp/BenefitGrid';
import { TimelineStepper } from '@/components/pdp/TimelineStepper';
import { IngredientsList } from '@/components/pdp/IngredientsList';
import { SupplementFacts } from '@/components/pdp/SupplementFacts';
import { ReviewWall } from '@/components/pdp/ReviewWall';
import { UGCCarousel } from '@/components/pdp/UGCCarousel';
import { TrustBanners } from '@/components/pdp/TrustBanners';
import { StickyCTA } from '@/components/pdp/StickyCTA';
import { SEOHead } from '@/components/SEOHead';
import { mockProduct } from '@/lib/data/product-mock';
import { ugcMedia } from '@/types/ugc';
import { BundleOption } from '@/types/bundle';
import { useToast } from '@/hooks/use-toast';

export default function ProductPage() {
  const { toast } = useToast();
  const [selectedBundle, setSelectedBundle] = useState<BundleOption | null>(null);

  const handleAddToCart = async (bundle: BundleOption) => {
    setSelectedBundle(bundle);

    // Simulate add to cart action
    // In production, this would integrate with Shopify/Recharge
    setTimeout(() => {
      toast({
        title: 'Adăugat în coș!',
        description: `${bundle.name} OptiSleep (${bundle.price} RON) a fost adăugat în coș.`,
      });

      // In production, this would trigger Shopify checkout
      console.log('Add to cart:', {
        productId: mockProduct.shopify?.productId,
        bundleId: bundle.id,
        quantity: bundle.quantity,
        price: bundle.price,
      });
    }, 500);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* SEO Meta Tags & Schema.org */}
      <SEOHead product={mockProduct} />

      {/* Hero Section */}
      <HeroPDP
        name={mockProduct.name}
        tagline={mockProduct.tagline}
        description={mockProduct.description}
        price={mockProduct.price}
        image={mockProduct.images.hero}
        onAddToCart={handleAddToCart}
      />

      {/* Trust Banners */}
      <TrustBanners badges={mockProduct.trustBadges} />

      {/* Benefits Section */}
      <BenefitGrid benefits={mockProduct.benefits} />

      {/* Timeline Section */}
      <TimelineStepper steps={mockProduct.timeline} />

      {/* Ingredients Section */}
      <IngredientsList ingredients={mockProduct.ingredients} />

      {/* Supplement Facts Section */}
      <SupplementFacts
        facts={mockProduct.supplementFacts}
        servingSize="1 jeleu"
        servingsPerContainer={60}
      />

      {/* Reviews Section */}
      <ReviewWall
        reviews={mockProduct.reviews}
        averageRating={4.9}
        totalReviews={2547}
      />

      {/* UGC Carousel Section */}
      <UGCCarousel media={ugcMedia} />

      {/* Sticky CTA */}
      <StickyCTA
        productName={mockProduct.name}
        price={mockProduct.price}
        rating={4.9}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
