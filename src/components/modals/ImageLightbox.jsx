import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';

export default function ImageLightbox({ images, activeIndex, onChangeIndex, onClose }) {
  const prefersReducedMotion = useReducedMotion();
  const closeBtnRef = useRef(null);
  const isOpen = activeIndex !== null && images && images[activeIndex];

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && images.length > 1) {
        onChangeIndex((activeIndex + 1) % images.length);
      } else if (e.key === 'ArrowLeft' && images.length > 1) {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, images, onChangeIndex, onClose]);

  const currentImage = isOpen ? images[activeIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && currentImage && (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-label={currentImage.caption || currentImage.alt}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={prefersReducedMotion ? false : { opacity: 1 }}
          exit={prefersReducedMotion ? false : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-charcoal/90 p-3 sm:p-6 backdrop-blur-xs"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mb-3 flex w-full max-w-5xl items-center justify-between text-cream"
          >
            <span className="text-xs font-medium text-cream/80 tabular-nums">
              {activeIndex + 1} / {images.length}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Tutup lightbox"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-cream/20 bg-charcoal/60 text-cream transition-colors hover:border-cream/50"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Image & Nav */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[78vh] w-full max-w-5xl items-center justify-center"
          >
            {images.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + images.length) % images.length)}
                aria-label="Gambar sebelumnya"
                className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 bg-charcoal/75 text-cream transition-colors hover:bg-charcoal"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}

            <m.img
              key={currentImage.src}
              src={currentImage.src}
              alt={currentImage.alt}
              loading="eager"
              decoding="async"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={prefersReducedMotion ? false : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="max-h-[76vh] max-w-full rounded-xl border border-cream/15 bg-off-white object-contain shadow-2xl"
            />

            {images.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
                aria-label="Gambar berikutnya"
                className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 bg-charcoal/75 text-cream transition-colors hover:bg-charcoal"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>

          {currentImage.caption && (
            <p
              onClick={(e) => e.stopPropagation()}
              className="mt-3 max-w-3xl text-center text-sm text-cream/90"
            >
              {currentImage.caption}
            </p>
          )}
        </m.div>
      )}
    </AnimatePresence>
  );
}
