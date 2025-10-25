import { useState } from 'react';
import { Check, ShoppingCart, Package, Sparkles } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { bundleOptions, BundleOption } from '@/types/bundle';
import { cn } from '@/lib/utils';

interface BundleSelectorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectBundle: (bundle: BundleOption) => void;
}

export function BundleSelector({
  open,
  onOpenChange,
  onSelectBundle,
}: BundleSelectorProps) {
  const [selectedBundle, setSelectedBundle] = useState<string>(bundleOptions[1].id);

  const handleConfirm = () => {
    const bundle = bundleOptions.find((b) => b.id === selectedBundle);
    if (bundle) {
      onSelectBundle(bundle);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display">
            Alege Pachetul Tău
          </DialogTitle>
          <DialogDescription>
            Economisești mai mult cu pachete mai mari. Livrare gratuită la toate pachetele.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          {bundleOptions.map((bundle) => {
            const isSelected = selectedBundle === bundle.id;

            return (
              <div
                key={bundle.id}
                onClick={() => setSelectedBundle(bundle.id)}
                className={cn(
                  'relative cursor-pointer rounded-xl border-2 p-6 transition-all duration-200',
                  isSelected
                    ? 'border-brand-terracotta bg-brand-terracotta/5 shadow-hover'
                    : 'border-neutral-200 hover:border-neutral-300 hover:shadow-soft'
                )}
              >
                {/* Popular Badge */}
                {bundle.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <div className="flex items-center gap-1.5 rounded-full bg-gradient-cta px-4 py-1.5 text-xs font-semibold text-white shadow-cta">
                      <Sparkles className="h-3.5 w-3.5" />
                      Cel Mai Popular
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between gap-4">
                  {/* Left - Bundle Info */}
                  <div className="flex items-center gap-4">
                    {/* Radio Circle */}
                    <div
                      className={cn(
                        'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
                        isSelected
                          ? 'border-brand-terracotta bg-brand-terracotta'
                          : 'border-neutral-300'
                      )}
                    >
                      {isSelected && <Check className="h-4 w-4 text-white" />}
                    </div>

                    {/* Icon */}
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-card">
                      <Package className="h-6 w-6 text-brand-forest" />
                    </div>

                    {/* Details */}
                    <div>
                      <h3 className="text-lg font-semibold text-neutral-900">
                        {bundle.name}
                      </h3>
                      <p className="text-sm text-neutral-600">{bundle.description}</p>
                    </div>
                  </div>

                  {/* Right - Pricing */}
                  <div className="text-right">
                    <div className="flex items-baseline gap-2 justify-end mb-1">
                      <span className="text-3xl font-bold text-neutral-900">
                        {bundle.price} RON
                      </span>
                      {bundle.compareAt && (
                        <span className="text-lg text-neutral-400 line-through">
                          {bundle.compareAt} RON
                        </span>
                      )}
                    </div>

                    {bundle.savings && (
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-sage/10 px-3 py-1">
                        <span className="text-sm font-semibold text-brand-forest">
                          Economisești {bundle.savings} RON ({bundle.savingsPercentage}%)
                        </span>
                      </div>
                    )}

                    {/* Price per jar */}
                    <p className="text-xs text-neutral-500 mt-2">
                      {(bundle.price / bundle.quantity).toFixed(0)} RON / borcan
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-neutral-200">
          <Button
            onClick={handleConfirm}
            size="lg"
            className="flex-1 bg-gradient-cta text-white shadow-cta hover:shadow-hover transition-all duration-300 text-lg py-6 group"
          >
            <ShoppingCart className="mr-2 h-5 w-5" />
            Adaugă în Coș
            <span className="ml-2 font-semibold">
              {bundleOptions.find((b) => b.id === selectedBundle)?.price} RON
            </span>
          </Button>

          <Button
            onClick={() => onOpenChange(false)}
            variant="outline"
            size="lg"
            className="sm:w-auto text-lg py-6"
          >
            Anulează
          </Button>
        </div>

        {/* Trust Badges */}
        <div className="flex items-center justify-center gap-6 pt-4 border-t border-neutral-100 text-sm text-neutral-600">
          <div className="flex items-center gap-1.5">
            <Check className="h-4 w-4 text-brand-sage" />
            <span>Livrare Gratuită</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Check className="h-4 w-4 text-brand-sage" />
            <span>Garanție 60 Zile</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Check className="h-4 w-4 text-brand-sage" />
            <span>Plată Securizată</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
