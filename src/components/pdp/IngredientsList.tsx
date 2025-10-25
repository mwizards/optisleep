import { Ingredient } from '@/types/product';
import { Badge } from '@/components/ui/badge';
import { FlaskConical, Leaf, CheckCircle } from 'lucide-react';

interface IngredientsListProps {
  ingredients: Ingredient[];
}

export function IngredientsList({ ingredients }: IngredientsListProps) {
  return (
    <section className="relative py-section bg-white">
      <div className="container mx-auto px-container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-sage/10 px-4 py-2 text-sm font-medium text-brand-forest mb-6">
            <FlaskConical className="h-4 w-4" />
            Ingrediente Premium
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-semibold text-neutral-900 mb-4">
            Știința din Interior
          </h2>
          <p className="text-lg text-neutral-600">
            Fiecare ingredient provine de la furnizori premium și este susținut de cercetări clinice.
          </p>
        </div>

        {/* Ingredients List */}
        <div className="max-w-5xl mx-auto space-y-6">
          {ingredients.map((ingredient, index) => (
            <div
              key={ingredient.id}
              className="group relative rounded-2xl bg-gradient-card border border-neutral-100 p-8 shadow-soft transition-all duration-300 hover:shadow-hover"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
                {/* Left - Ingredient Info */}
                <div>
                  {ingredient.image && (
                    <div className="mb-4 aspect-square w-24 overflow-hidden rounded-xl">
                      <img
                        src={ingredient.image}
                        alt={ingredient.name}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  )}

                  <h3 className="font-display text-2xl font-semibold text-neutral-900 mb-2">
                    {ingredient.name}
                  </h3>

                  {ingredient.scientificName && (
                    <p className="text-sm italic text-neutral-500 mb-3">
                      {ingredient.scientificName}
                    </p>
                  )}

                  <div className="inline-flex items-center gap-2 rounded-full bg-brand-cream px-3 py-1.5">
                    <span className="text-sm font-semibold text-brand-earth">
                      {ingredient.amount}
                    </span>
                  </div>

                  {ingredient.clinicallyStudied && (
                    <div className="mt-4 flex items-center gap-2 text-sm text-brand-forest">
                      <FlaskConical className="h-4 w-4" />
                      <span className="font-medium">Studiat Clinic</span>
                    </div>
                  )}
                </div>

                {/* Right - Benefits */}
                <div>
                  <h4 className="text-sm font-semibold text-neutral-500 uppercase tracking-wide mb-4">
                    Beneficii Cheie
                  </h4>
                  <ul className="space-y-3">
                    {ingredient.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-brand-sage shrink-0 mt-0.5" />
                        <span className="text-neutral-700 leading-relaxed">
                          {benefit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Gradient border on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 transition-opacity group-hover:opacity-100 bg-gradient-to-r from-brand-sage/10 via-transparent to-brand-forest/10 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Quality Badges */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-6">
          <div className="flex items-center gap-2 text-sm text-neutral-600">
            <Leaf className="h-5 w-5 text-brand-sage" />
            <span className="font-medium">Surse Naturale</span>
          </div>
          <div className="h-4 w-px bg-neutral-200" />
          <div className="flex items-center gap-2 text-sm text-neutral-600">
            <FlaskConical className="h-5 w-5 text-brand-forest" />
            <span className="font-medium">Verificat în Laborator</span>
          </div>
          <div className="h-4 w-px bg-neutral-200" />
          <div className="flex items-center gap-2 text-sm text-neutral-600">
            <CheckCircle className="h-5 w-5 text-brand-gold" />
            <span className="font-medium">Testat de Terți</span>
          </div>
        </div>
      </div>
    </section>
  );
}
