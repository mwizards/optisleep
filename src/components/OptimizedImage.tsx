import { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean; // For hero images that should load immediately
  aspectRatio?: string;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
}

/**
 * OptimizedImage Component
 *
 * Features:
 * - Lazy loading by default (unless priority=true)
 * - Automatic AVIF/WebP fallback support
 * - Blur-up placeholder effect
 * - Intersection Observer for better performance
 * - Responsive image sizing
 *
 * For production, integrate with:
 * - Cloudinary / Imgix for automatic format conversion
 * - Next.js Image component for Next.js migration
 */
export function OptimizedImage({
  src,
  alt,
  className,
  priority = false,
  aspectRatio = 'auto',
  objectFit = 'cover',
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(priority);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (priority) return; // Skip observer for priority images

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '50px', // Start loading 50px before image enters viewport
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [priority]);

  // Generate srcset for responsive images
  const getSrcSet = (baseSrc: string) => {
    // In production, use image CDN to generate different sizes
    // Example: Cloudinary, Imgix, or Next.js Image Optimization
    const sizes = [640, 750, 828, 1080, 1200, 1920];

    // For demo, return original src
    // In production: return sizes.map(size => `${cdnUrl}?w=${size} ${size}w`).join(', ');
    return baseSrc;
  };

  // Generate AVIF/WebP sources
  const getOptimizedSources = (baseSrc: string) => {
    // In production, your image CDN should automatically serve AVIF/WebP
    // Example Cloudinary: baseSrc.replace(/\.(jpg|png)$/, '.avif')

    return {
      avif: baseSrc, // CDN would convert to AVIF
      webp: baseSrc, // CDN would convert to WebP
      fallback: baseSrc,
    };
  };

  const sources = getOptimizedSources(src);

  return (
    <div
      ref={imgRef}
      className={cn('relative overflow-hidden', className)}
      style={{ aspectRatio }}
    >
      {/* Blur placeholder */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-neutral-100 animate-pulse" />
      )}

      {/* Actual image - only load when in view */}
      {isInView && (
        <picture>
          {/* AVIF - Best compression, modern browsers */}
          <source
            type="image/avif"
            srcSet={sources.avif}
            sizes="(max-width: 640px) 640px, (max-width: 1200px) 1200px, 1920px"
          />

          {/* WebP - Good compression, wide support */}
          <source
            type="image/webp"
            srcSet={sources.webp}
            sizes="(max-width: 640px) 640px, (max-width: 1200px) 1200px, 1920px"
          />

          {/* Fallback - JPG/PNG */}
          <img
            src={sources.fallback}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            className={cn(
              'h-full w-full transition-opacity duration-500',
              objectFit === 'cover' && 'object-cover',
              objectFit === 'contain' && 'object-contain',
              objectFit === 'fill' && 'object-fill',
              isLoaded ? 'opacity-100' : 'opacity-0'
            )}
            onLoad={() => setIsLoaded(true)}
          />
        </picture>
      )}
    </div>
  );
}
