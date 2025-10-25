import { useState, useEffect } from 'react';
import { ShoppingCart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BundleSelector } from './BundleSelector';
import { BundleOption } from '@/types/bundle';
import { cn } from '@/lib/utils';

interface StickyCTAProps {
  productName: string;
  price: {
    amount: number;
    currency: string;
  };
  rating?: number;
  onAddToCart: (bundle: BundleOption) => void;
}

export function StickyCTA({
  productName,
  price,
  rating = 4.9,
  onAddToCart,
}: StickyCTAProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [bundleSelectorOpen, setBundleSelectorOpen] = useState(false);

  const handleBundleSelect = (bundle: BundleOption) => {
    onAddToCart(bundle);
  };

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA after scrolling past hero section (approx 600px)
      setIsVisible(window.scrollY > 600);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div
        className={cn(
          'fixed bottom-0 left-0 right-0 z-50 transform transition-all duration-300 ease-in-out',
          isVisible ? 'translate-y-0' : 'translate-y-full'
        )}
      >
        {/* Backdrop blur */}
        <div className="absolute inset-0 bg-white/80 backdrop-blur-lg border-t border-neutral-200 shadow-glass" />

        {/* Content */}
        <div className="relative container mx-auto px-container py-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            {/* Product Info */}
            <div className="flex items-center gap-4">
              <div>
                <h3 className="font-semibold text-neutral-900 text-sm lg:text-base">
                  {productName}
                </h3>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-brand-gold text-brand-gold" />
                    <span className="text-xs font-medium text-neutral-700">{rating}</span>
                  </div>
                  <span className="text-xs text-neutral-400">•</span>
                  <span className="text-xs text-neutral-600">2,500+ recenzii</span>
                </div>
              </div>
            </div>

            {/* Price & CTA */}
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold text-neutral-900">
                  {price.amount} {price.currency}
                </div>
                <div className="text-xs text-neutral-500">Livrare gratuită</div>
              </div>

              <Button
                onClick={() => setBundleSelectorOpen(true)}
                size="lg"
                className="bg-gradient-cta text-white shadow-cta hover:shadow-hover transition-all duration-300 group"
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Comandă Acum
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bundle Selector Dialog */}
      <BundleSelector
        open={bundleSelectorOpen}
        onOpenChange={setBundleSelectorOpen}
        onSelectBundle={handleBundleSelect}
      />
    </>
  );
}
