import { TimelineStep } from '@/types/product';
import { CheckCircle2, TrendingUp } from 'lucide-react';

interface TimelineStepperProps {
  steps: TimelineStep[];
}

export function TimelineStepper({ steps }: TimelineStepperProps) {
  return (
    <section className="relative py-section bg-gradient-timeline">
      <div className="container mx-auto px-container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-forest/10 px-4 py-2 text-sm font-medium text-brand-forest mb-6">
            <TrendingUp className="h-4 w-4" />
            Călătoria Ta Spre Sănătate
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-semibold text-neutral-900 mb-4">
            Ce să Te Aștepți
          </h2>
          <p className="text-lg text-neutral-600">
            Urmărește progresul pe măsură ce corpul tău se adaptează și se optimizează cu ingrediente studiate clinic.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Timeline Line - Desktop */}
          <div className="hidden lg:block absolute left-0 right-0 top-12 h-0.5 bg-gradient-to-r from-brand-sage/20 via-brand-sage to-brand-sage/20" />

          {/* Steps Grid */}
          <div className="grid gap-12 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className="relative"
                style={{
                  animationDelay: `${index * 150}ms`,
                }}
              >
                {/* Timeline Connector - Mobile */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden absolute left-6 top-14 bottom-0 w-0.5 bg-gradient-to-b from-brand-sage to-brand-sage/20" />
                )}

                {/* Step Number Circle */}
                <div className="relative z-10 mb-6">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-gradient-to-br from-brand-forest to-brand-sage shadow-card">
                    <CheckCircle2 className="h-6 w-6 text-white" />
                  </div>
                  {/* Connection Point - Desktop */}
                  <div className="hidden lg:block absolute left-1/2 top-full h-8 w-0.5 -translate-x-1/2 bg-brand-sage/30" />
                </div>

                {/* Content Card */}
                <div className="relative ml-16 lg:ml-0">
                  <div className="rounded-xl bg-white p-6 shadow-soft transition-all duration-300 hover:shadow-card">
                    {/* Time Label */}
                    <div className="mb-3 inline-block rounded-full bg-brand-cream px-3 py-1 text-xs font-semibold text-brand-earth uppercase tracking-wider">
                      {step.time}
                    </div>

                    {/* Title */}
                    <h3 className="font-display text-lg font-semibold text-neutral-900 mb-2">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                      {step.description}
                    </p>

                    {/* Metrics */}
                    {step.metrics && step.metrics.length > 0 && (
                      <div className="space-y-2 pt-4 border-t border-neutral-100">
                        {step.metrics.map((metric) => (
                          <div key={metric.label} className="flex items-center justify-between">
                            <span className="text-xs text-neutral-500">{metric.label}</span>
                            <span className="text-sm font-semibold text-brand-forest">
                              {metric.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Clinical Study Reference */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="rounded-2xl bg-brand-cream/50 border border-brand-tan/20 p-8 text-center">
            <p className="text-sm text-neutral-600 leading-relaxed">
              <span className="font-semibold text-neutral-900">Studiu Clinic:</span>{' '}
              Rezultate bazate pe un studiu randomizat, dublu-orb, controlat cu placebo, pe 12 săptămâni cu 150 participanți.
              Rezultatele individuale pot varia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
