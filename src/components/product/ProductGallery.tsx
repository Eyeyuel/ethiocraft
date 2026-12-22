import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';

export interface ProductGalleryProps {
  readonly images: readonly string[];
  readonly alt: string;
}

export function ProductGallery({ images, alt }: ProductGalleryProps) {
  const { t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const safeIndex = selectedIndex < images.length ? selectedIndex : 0;
  const activeImage = images[safeIndex] ?? images[0];

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface-muted">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeImage}
            src={activeImage}
            alt={alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="h-full w-full object-cover"
          />
        </AnimatePresence>
      </div>

      {images.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {images.map((src, index) => {
            const isSelected = index === safeIndex;
            return (
              <button
                key={src}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`${t.product.thumbnailAriaPrefix} ${index + 1}: ${alt}`}
                aria-current={isSelected}
                className={cn(
                  'h-16 w-20 shrink-0 cursor-pointer overflow-hidden rounded-[var(--radius-sm)] border-2 bg-surface-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:h-20 sm:w-24',
                  isSelected ? 'border-primary' : 'border-border hover:border-primary/40',
                )}
              >
                <img
                  src={src}
                  alt=""
                  className="h-full w-full object-cover"
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      )}

      <p className="text-xs leading-[18px] text-ink-muted">{t.product.galleryCaption}</p>
    </div>
  );
}
