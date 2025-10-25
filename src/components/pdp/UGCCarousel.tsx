import { useState, useRef } from 'react';
import { UGCMedia } from '@/types/ugc';
import { ChevronLeft, ChevronRight, Play, BadgeCheck, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface UGCCarouselProps {
  media: UGCMedia[];
}

const platformIcons = {
  instagram: '📷',
  tiktok: '🎵',
  youtube: '▶️',
  facebook: '👥',
};

export function UGCCarousel({ media }: UGCCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;

    const container = scrollContainerRef.current;
    const cardWidth = container.querySelector('.ugc-card')?.clientWidth || 0;
    const gap = 16; // gap-4 = 16px
    const scrollAmount = cardWidth + gap;

    if (direction === 'left') {
      container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      setCurrentIndex(Math.max(0, currentIndex - 1));
    } else {
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      setCurrentIndex(Math.min(media.length - 1, currentIndex + 1));
    }
  };

  return (
    <section className="relative py-section bg-gradient-to-b from-white to-neutral-50">
      <div className="container mx-auto px-container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-terracotta/10 px-4 py-2 text-sm font-medium text-brand-terracotta mb-6">
            <Users className="h-4 w-4" />
            Experiențe Reale
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-semibold text-neutral-900 mb-4">
            Comunitatea OptiSleep
          </h2>
          <p className="text-lg text-neutral-600">
            Alătură-te miilor de persoane care au transformat somnul lor cu OptiSleep
          </p>
        </div>

        {/* Carousel */}
        <div className="relative max-w-7xl mx-auto">
          {/* Navigation Buttons */}
          <Button
            onClick={() => scroll('left')}
            disabled={currentIndex === 0}
            variant="outline"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-12 w-12 rounded-full bg-white shadow-card hover:shadow-hover disabled:opacity-30 disabled:cursor-not-allowed -translate-x-1/2 hidden lg:flex"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>

          <Button
            onClick={() => scroll('right')}
            disabled={currentIndex >= media.length - 3}
            variant="outline"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-12 w-12 rounded-full bg-white shadow-card hover:shadow-hover disabled:opacity-30 disabled:cursor-not-allowed translate-x-1/2 hidden lg:flex"
          >
            <ChevronRight className="h-6 w-6" />
          </Button>

          {/* Scrollable Container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {media.map((item, index) => (
              <div
                key={item.id}
                className="ugc-card flex-shrink-0 w-[280px] sm:w-[320px] snap-start"
                style={{
                  animationDelay: `${index * 50}ms`,
                }}
              >
                <div className="group relative rounded-2xl bg-white border border-neutral-200 overflow-hidden shadow-soft hover:shadow-hover transition-all duration-300">
                  {/* Media */}
                  <div className="relative aspect-square overflow-hidden bg-neutral-100">
                    <img
                      src={item.type === 'video' ? item.thumbnail : item.url}
                      alt={`UGC from ${item.author}`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Video Play Overlay */}
                    {item.type === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-card">
                          <Play className="h-8 w-8 text-brand-forest ml-1" fill="currentColor" />
                        </div>
                      </div>
                    )}

                    {/* Platform Badge */}
                    {item.platform && (
                      <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs">
                        {platformIcons[item.platform]}
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold text-neutral-900 text-sm">
                        {item.author}
                      </span>
                      {item.verified && (
                        <BadgeCheck className="h-4 w-4 text-brand-forest" />
                      )}
                    </div>
                    {item.caption && (
                      <p className="text-sm text-neutral-600 line-clamp-2">
                        {item.caption}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Scroll Indicators */}
          <div className="flex items-center justify-center gap-2 mt-6 lg:hidden">
            {Array.from({ length: Math.ceil(media.length / 2) }).map((_, idx) => (
              <div
                key={idx}
                className={cn(
                  'h-2 rounded-full transition-all duration-300',
                  idx === Math.floor(currentIndex / 2)
                    ? 'w-8 bg-brand-terracotta'
                    : 'w-2 bg-neutral-300'
                )}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-neutral-600 mb-4">
            Partajează experiența ta cu{' '}
            <span className="font-semibold text-brand-forest">#OptiSleepRomania</span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-neutral-500">
            <span>📷 Instagram</span>
            <span>•</span>
            <span>🎵 TikTok</span>
            <span>•</span>
            <span>👥 Facebook</span>
          </div>
        </div>
      </div>

      {/* Hide scrollbar globally for this component */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
