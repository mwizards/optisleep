import { Review } from '@/types/product';
import { Star, StarHalf, BadgeCheck, ThumbsUp } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

interface ReviewWallProps {
  reviews: Review[];
  averageRating?: number;
  totalReviews?: number;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        if (star <= Math.floor(rating)) {
          return <Star key={star} className="h-4 w-4 fill-brand-gold text-brand-gold" />;
        } else if (star === Math.ceil(rating) && rating % 1 !== 0) {
          return <StarHalf key={star} className="h-4 w-4 fill-brand-gold text-brand-gold" />;
        } else {
          return <Star key={star} className="h-4 w-4 text-neutral-300" />;
        }
      })}
    </div>
  );
}

export function ReviewWall({
  reviews,
  averageRating = 4.8,
  totalReviews,
}: ReviewWallProps) {
  const displayReviews = reviews.slice(0, 6);
  const total = totalReviews || reviews.length;

  return (
    <section className="relative py-section bg-gradient-card">
      <div className="container mx-auto px-container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-brand-forest mb-6 shadow-soft">
            <ThumbsUp className="h-4 w-4" />
            Recenzii Clienți
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-semibold text-neutral-900 mb-6">
            Îndrăgit de Mii de Oameni
          </h2>

          {/* Rating Summary */}
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <div className="flex items-baseline gap-2">
              <span className="text-6xl font-bold text-neutral-900">{averageRating}</span>
              <span className="text-2xl text-neutral-500">/5</span>
            </div>
            <div className="text-left">
              <div className="flex items-center gap-2 mb-1">
                <StarRating rating={averageRating} />
              </div>
              <p className="text-sm text-neutral-600">
                Bazat pe {total.toLocaleString()}+ recenzii verificate
              </p>
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
          {displayReviews.map((review, index) => (
            <div
              key={review.id}
              className="group relative"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <div className="h-full rounded-2xl bg-white p-6 shadow-soft transition-all duration-300 hover:shadow-hover">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={review.avatar} alt={review.author} />
                      <AvatarFallback className="bg-brand-sage/10 text-brand-forest font-semibold">
                        {review.author
                          .split(' ')
                          .map((n) => n[0])
                          .join('')
                          .toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-neutral-900">{review.author}</h4>
                        {review.verified && (
                          <BadgeCheck className="h-4 w-4 text-brand-forest" />
                        )}
                      </div>
                      <p className="text-xs text-neutral-500">{review.date}</p>
                    </div>
                  </div>
                </div>

                {/* Rating */}
                <div className="mb-3">
                  <StarRating rating={review.rating} />
                </div>

                {/* Review Title */}
                {review.title && (
                  <h5 className="font-semibold text-neutral-900 mb-2">{review.title}</h5>
                )}

                {/* Review Content */}
                <p className="text-sm text-neutral-600 leading-relaxed line-clamp-4">
                  {review.content}
                </p>

                {/* Verified Badge */}
                {review.verified && (
                  <div className="mt-4 pt-4 border-t border-neutral-100">
                    <Badge
                      variant="secondary"
                      className="bg-brand-sage/10 text-brand-forest hover:bg-brand-sage/20"
                    >
                      <BadgeCheck className="h-3 w-3 mr-1" />
                      Cumpărare Verificată
                    </Badge>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-6 text-center shadow-soft">
              <div className="text-3xl font-bold text-brand-forest mb-1">98%</div>
              <div className="text-sm text-neutral-600">Ar Recomanda</div>
            </div>
            <div className="rounded-xl bg-white p-6 text-center shadow-soft">
              <div className="text-3xl font-bold text-brand-terracotta mb-1">4.9/5</div>
              <div className="text-sm text-neutral-600">Rating Mediu</div>
            </div>
            <div className="rounded-xl bg-white p-6 text-center shadow-soft">
              <div className="text-3xl font-bold text-brand-gold mb-1">{(total / 1000).toFixed(1)}K+</div>
              <div className="text-sm text-neutral-600">Clienți Mulțumiți</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
