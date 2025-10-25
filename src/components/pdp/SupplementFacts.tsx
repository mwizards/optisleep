import { SupplementFact } from '@/types/product';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, Shield } from 'lucide-react';

interface SupplementFactsProps {
  facts: SupplementFact[];
  servingSize?: string;
  servingsPerContainer?: number;
}

export function SupplementFacts({
  facts,
  servingSize = '2 capsules',
  servingsPerContainer = 30,
}: SupplementFactsProps) {
  return (
    <section className="relative py-section bg-neutral-50">
      <div className="container mx-auto px-container">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-brand-forest mb-6 shadow-soft">
              <FileText className="h-4 w-4" />
              Informații Nutriționale
            </div>
            <h2 className="font-display text-4xl lg:text-5xl font-semibold text-neutral-900 mb-4">
              Valori Nutriționale
            </h2>
          </div>

          <Tabs defaultValue="facts" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="facts" className="text-base">
                Valori Nutriționale
              </TabsTrigger>
              <TabsTrigger value="quality" className="text-base">
                Calitate & Siguranță
              </TabsTrigger>
            </TabsList>

            {/* Supplement Facts Table */}
            <TabsContent value="facts" className="mt-0">
              <div className="rounded-2xl bg-white border-2 border-neutral-900 overflow-hidden shadow-card">
                {/* Header */}
                <div className="border-b-8 border-neutral-900 px-6 py-4">
                  <h3 className="font-display text-3xl font-bold text-neutral-900">
                    Valori Nutriționale
                  </h3>
                </div>

                {/* Serving Info */}
                <div className="border-b-4 border-neutral-900 px-6 py-4 space-y-1">
                  <div className="flex justify-between items-baseline">
                    <span className="font-semibold text-neutral-900">Mărime Porție</span>
                    <span className="text-neutral-700">{servingSize}</span>
                  </div>
                  <div className="flex justify-between items-baseline">
                    <span className="font-semibold text-neutral-900">Porții pe Borcan</span>
                    <span className="text-neutral-700">{servingsPerContainer}</span>
                  </div>
                </div>

                {/* Column Headers */}
                <div className="border-b-2 border-neutral-900 px-6 py-2 bg-neutral-50">
                  <div className="grid grid-cols-[1fr_auto_auto] gap-4 text-xs font-bold text-neutral-900 uppercase tracking-wide">
                    <div></div>
                    <div className="text-right">Cantitate pe Porție</div>
                    <div className="text-right w-16">% VNR*</div>
                  </div>
                </div>

                {/* Facts Rows */}
                <div className="divide-y divide-neutral-200">
                  {facts.map((fact) => (
                    <div
                      key={fact.id}
                      className="px-6 py-3 hover:bg-neutral-50 transition-colors"
                    >
                      <div className="grid grid-cols-[1fr_auto_auto] gap-4 items-baseline">
                        <div>
                          <span className="font-medium text-neutral-900">{fact.nutrient}</span>
                        </div>
                        <div className="text-right font-semibold text-neutral-900">
                          {fact.amount} {fact.unit}
                        </div>
                        <div className="text-right w-16 font-semibold text-neutral-900">
                          {fact.dailyValue || '†'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="border-t-4 border-neutral-900 px-6 py-4 bg-neutral-50">
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    * VNR (Valori Nutritive de Referință) bazate pe o dietă de 2.000 calorii.
                  </p>
                  <p className="text-xs text-neutral-600 leading-relaxed mt-1">
                    † Valoare nutritivă de referință nespecificată.
                  </p>
                </div>
              </div>

              {/* Additional Info */}
              <div className="mt-6 rounded-xl bg-brand-cream/50 border border-brand-tan/20 p-6">
                <p className="text-sm text-neutral-600 leading-relaxed">
                  <span className="font-semibold text-neutral-900">Alți Ingredienți:</span>{' '}
                  Pectină, Lycasin 85/55 (sirop de maltitol), Zaharoză, Sorbitol Merisorb 300, Colorant (Purple Plum), Aromă (coacăze negre), Acid citric 50%.
                </p>
                <p className="text-sm text-neutral-600 leading-relaxed mt-3">
                  <span className="font-semibold text-neutral-900">Mod de Administrare:</span>{' '}
                  Consumă 1 jeleu zilnic, cu 30 minute înainte de culcare, sau conform indicațiilor medicului tău.
                </p>
              </div>
            </TabsContent>

            {/* Quality & Safety */}
            <TabsContent value="quality" className="mt-0">
              <div className="rounded-2xl bg-white border border-neutral-200 p-8 shadow-card">
                <div className="grid gap-8 md:grid-cols-2">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-sage/10">
                        <Shield className="h-5 w-5 text-brand-forest" />
                      </div>
                      <h3 className="font-display text-xl font-semibold text-neutral-900">
                        Standarde de Calitate
                      </h3>
                    </div>
                    <ul className="space-y-3 text-sm text-neutral-600">
                      <li className="flex items-start gap-2">
                        <span className="text-brand-sage mt-0.5">✓</span>
                        <span>Produs în facilități certificate GMP</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-brand-sage mt-0.5">✓</span>
                        <span>Testat de terți pentru puritate și potență</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-brand-sage mt-0.5">✓</span>
                        <span>Fără OGM și fără gluten</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-brand-sage mt-0.5">✓</span>
                        <span>Fără coloranți, arome sau conservanți artificiali</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-terracotta/10">
                        <FileText className="h-5 w-5 text-brand-terracotta" />
                      </div>
                      <h3 className="font-display text-xl font-semibold text-neutral-900">
                        Informații de Siguranță
                      </h3>
                    </div>
                    <ul className="space-y-3 text-sm text-neutral-600">
                      <li>Consultă medicul înaintea utilizării dacă ești gravidă sau alăptezi</li>
                      <li>A se păstra la loc inaccesibil copiilor</li>
                      <li>A se păstra într-un loc răcoros și uscat, ferit de lumina directă</li>
                      <li>A nu se utiliza dacă sigiliul de siguranță este rupt sau lipsește</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-neutral-200">
                  <p className="text-xs text-neutral-500 text-center">
                    Aceste afirmații nu au fost evaluate de Autoritatea Europeană pentru Siguranța Alimentară (EFSA).
                    Acest produs nu este destinat să diagnosticheze, trateze, vindece sau prevină nicio boală.
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
