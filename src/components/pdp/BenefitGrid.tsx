import { LucideIcon, Brain, Heart, Zap, Shield, Moon, Sparkles } from 'lucide-react';
import { Benefit } from '@/types/product';

interface BenefitGridProps {
  benefits: Benefit[];
}

// Icon mapping
const iconMap: Record<string, LucideIcon> = {
  brain: Brain,
  heart: Heart,
  zap: Zap,
  shield: Shield,
  moon: Moon,
  sparkles: Sparkles,
};

export function BenefitGrid({ benefits }: BenefitGridProps) {
  return (
    <section className="relative py-section-sm bg-gradient-benefits">
      <div className="container mx-auto px-container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-sage/10 px-4 py-2 text-sm font-medium text-brand-forest mb-6">
            <Sparkles className="h-4 w-4" />
            Beneficii Validate Științific
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-semibold text-neutral-900 mb-4">
            Proiectat pentru Sănătatea Ta
          </h2>
          <p className="text-lg text-neutral-600">
            Fiecare ingredient este selectat cu grijă și studiat clinic pentru rezultate reale.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = iconMap[benefit.icon] || Sparkles;

            return (
              <div
                key={benefit.id}
                className="group relative"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <div className="relative h-full rounded-2xl bg-white p-8 shadow-soft transition-all duration-300 hover:shadow-hover">
                  {/* Icon */}
                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-card">
                    <Icon className="h-7 w-7 text-brand-forest" />
                  </div>

                  {/* Content */}
                  <h3 className="font-display text-xl font-semibold text-neutral-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    {benefit.description}
                  </p>

                  {/* Hover Effect Border */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-transparent transition-colors group-hover:border-brand-sage/20" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-sm font-medium text-neutral-500 uppercase tracking-wide mb-4">
            Recomandat de Profesioniști
          </p>
          <div className="flex items-center justify-center gap-8 flex-wrap">
            {['Testat de Terți', 'Fără OGM', 'Certificat GMP', 'Calitate Elvețiană'].map((badge) => (
              <div key={badge} className="flex items-center gap-2 text-sm text-neutral-600">
                <div className="h-1.5 w-1.5 rounded-full bg-brand-sage" />
                {badge}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
