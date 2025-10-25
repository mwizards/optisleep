import { useState } from 'react';
import { ArrowRight, ShieldCheck, Leaf, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BundleSelector } from './BundleSelector';
import { BundleOption } from '@/types/bundle';

interface HeroPDPProps {
  name: string;
  tagline: string;
  description: string;
  price: {
    amount: number;
    currency: string;
    compareAt?: number;
  };
  image: string;
  onAddToCart: (bundle: BundleOption) => void;
}

export function HeroPDP({
  name,
  tagline,
  description,
  price,
  image,
  onAddToCart,
}: HeroPDPProps) {
  const [bundleSelectorOpen, setBundleSelectorOpen] = useState(false);

  const savings = price.compareAt
    ? Math.round(((price.compareAt - price.amount) / price.compareAt) * 100)
    : 0;

  const handleBundleSelect = (bundle: BundleOption) => {
    onAddToCart(bundle);
  };

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="container mx-auto px-container py-20 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left Column - Content */}
            <div className="space-y-8 lg:pr-8">
              {/* Trust Indicators */}
              <div className="flex flex-wrap gap-4 text-sm text-neutral-600">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-brand-forest" />
                  <span>Testat de Terți</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Leaf className="h-4 w-4 text-brand-sage" />
                  <span>Științific Validat</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-brand-gold" />
                  <span>Calitate Premium</span>
                </div>
              </div>

              {/* Headline */}
              <div className="space-y-4">
                <h1 className="font-display text-5xl lg:text-7xl font-semibold text-neutral-900 leading-[1.1] tracking-tight">
                  {name}
                </h1>
                <p className="text-xl lg:text-2xl text-brand-earth font-medium">
                  {tagline}
                </p>
              </div>

              {/* Description */}
              <p className="text-lg text-neutral-600 leading-relaxed max-w-xl">
                {description}
              </p>

              {/* Pricing */}
              <div className="flex items-baseline gap-3 pt-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-sm text-neutral-600">De la</span>
                  <div className="text-5xl font-semibold text-neutral-900">
                    {price.amount} {price.currency}
                  </div>
                </div>
                {price.compareAt && (
                  <>
                    <div className="text-2xl text-neutral-400 line-through">
                      {price.compareAt} {price.currency}
                    </div>
                    <div className="rounded-full bg-brand-terracotta/10 px-3 py-1 text-sm font-medium text-brand-terracotta">
                      -{savings}%
                    </div>
                  </>
                )}
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  onClick={() => setBundleSelectorOpen(true)}
                  size="lg"
                  className="bg-gradient-cta text-white shadow-cta hover:shadow-hover transition-all duration-300 text-lg px-8 py-6 h-auto group"
                >
                  Comandă Acum
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-neutral-300 hover:border-neutral-400 text-neutral-700 text-lg px-8 py-6 h-auto"
                >
                  Mai Multe Detalii
                </Button>
              </div>

              {/* Guarantee Badge */}
              <div className="flex items-center gap-3 pt-6 text-sm text-neutral-600">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-sage/10">
                  <ShieldCheck className="h-5 w-5 text-brand-forest" />
                </div>
                <div>
                  <div className="font-medium text-neutral-900">Garanție 60 Zile Banii Înapoi</div>
                  <div className="text-neutral-500">Încearcă fără risc</div>
                </div>
              </div>
            </div>

            {/* Right Column - Product Image */}
            <div className="relative">
              <div className="relative aspect-square lg:aspect-[4/5] overflow-hidden rounded-3xl shadow-card">
                <img
                  src={image}
                  alt={name}
                  className="h-full w-full object-cover"
                  loading="eager"
                />

                {/* Floating Badge */}
                <div className="absolute top-6 right-6 rounded-2xl bg-white/95 backdrop-blur-sm px-4 py-3 shadow-glass">
                  <div className="text-xs font-medium text-neutral-500 uppercase tracking-wide">
                    Cel Mai Popular
                  </div>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-2xl font-bold text-brand-terracotta">4.9</span>
                    <span className="text-sm text-neutral-600">/5</span>
                  </div>
                  <div className="text-xs text-neutral-500 mt-0.5">
                    2,500+ recenzii
                  </div>
                </div>
              </div>

              {/* Background Decoration */}
              <div className="absolute -z-10 -top-8 -right-8 h-64 w-64 rounded-full bg-brand-sage/10 blur-3xl" />
              <div className="absolute -z-10 -bottom-8 -left-8 h-64 w-64 rounded-full bg-brand-terracotta/10 blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Bundle Selector Dialog */}
      <BundleSelector
        open={bundleSelectorOpen}
        onOpenChange={setBundleSelectorOpen}
        onSelectBundle={handleBundleSelect}
      />
    </>
  );
}
