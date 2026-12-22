import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Eye, FileText } from 'lucide-react';
import { certificates } from '../../data/certificates';
import { downloadFile } from '../../lib/utils';
import PrimaryButton from '../common/PrimaryButton';
import ScrollReveal from '../common/ScrollReveal';
import SectionHeading from '../common/SectionHeading';

function getVisibleCount(width) {
  if (width >= 1024) return 3;
  if (width >= 640) return 2;
  return 1;
}

export default function Certificates({ onViewImage }) {
  const [visibleCount, setVisibleCount] = useState(() =>
    typeof window !== 'undefined' ? getVisibleCount(window.innerWidth) : 3
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setVisibleCount(getVisibleCount(window.innerWidth));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, certificates.length - visibleCount);
  const safeIndex = Math.min(currentIndex, maxIndex);
  const totalDots = maxIndex + 1;

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, Math.min(prev, maxIndex) - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, Math.min(prev, maxIndex) + 1));
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 45) {
      handleNext();
    } else if (distance < -45) {
      handlePrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <section
      id="certificates"
      className="border-b border-soft-beige bg-sand/55 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            number="05"
            label="Certificates"
            title="Sertifikat &"
            accentTitle="Pelatihan"
            description="Dokumentasi sertifikat kelulusan dan pelatihan resmi yang dapat dilihat langsung atau diunduh dalam format PDF."
          />
        </ScrollReveal>

        {certificates.length === 0 ? (
          <div className="rounded-2xl border border-soft-beige bg-off-white p-8 text-center text-sm text-warm-gray">
            Belum ada dokumen sertifikat yang tersedia di folder assets.
          </div>
        ) : (
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Galeri Sertifikat"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-muted-gold rounded-2xl"
          >
            {/* Outer slider wrapper with side gutters on sm+ so circular nav buttons never cover cards */}
            <div className="relative sm:px-14">
              {certificates.length > visibleCount && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={safeIndex === 0}
                    aria-label="Sertifikat sebelumnya"
                    className="hidden sm:inline-flex absolute left-0 top-1/2 z-10 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-soft-beige bg-off-white/95 text-charcoal shadow-xs transition-all duration-200 hover:scale-105 hover:border-muted-gold hover:bg-off-white hover:shadow-md disabled:pointer-events-none disabled:opacity-35"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={safeIndex >= maxIndex}
                    aria-label="Sertifikat berikutnya"
                    className="hidden sm:inline-flex absolute right-0 top-1/2 z-10 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-soft-beige bg-off-white/95 text-charcoal shadow-xs transition-all duration-200 hover:scale-105 hover:border-muted-gold hover:bg-off-white hover:shadow-md disabled:pointer-events-none disabled:opacity-35"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}

              <div className="-mx-3 overflow-hidden py-1">
                <div
                  style={{
                    transform: `translateX(-${(safeIndex * 100) / visibleCount}%)`,
                  }}
                  className="flex transition-transform duration-500 ease-in-out"
                >
                  {certificates.map((cert, idx) => (
                    <div
                      key={cert.id}
                      style={{ flex: `0 0 ${100 / visibleCount}%` }}
                      className="min-w-0 px-3"
                    >
                      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-soft-beige bg-off-white transition-all duration-200 hover:-translate-y-0.5 hover:border-muted-gold/70 hover:shadow-sm">
                        {/* Thumbnail + Glassmorphism Overlay */}
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand">
                          {cert.previewImageUrl ? (
                            <img
                              src={cert.previewImageUrl}
                              alt={`Sertifikat ${cert.name}`}
                              width={640}
                              height={480}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                          ) : (
                            <div className="flex h-full flex-col items-center justify-center gap-2 px-4 text-center text-warm-gray">
                              <FileText className="h-8 w-8 text-muted-gold" aria-hidden="true" />
                              <span className="text-xs font-medium">
                                Pratinjau gambar tidak tersedia.
                              </span>
                            </div>
                          )}

                          <div className="absolute inset-x-0 bottom-0 border-t border-off-white/25 bg-charcoal/75 px-4 py-3 backdrop-blur-md">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-sand/90">
                              {cert.issuer}
                            </p>
                            <h3 className="mt-0.5 line-clamp-2 text-sm font-semibold leading-snug text-off-white">
                              {cert.name}
                            </h3>
                          </div>
                        </div>

                        {/* Compact Action Footer */}
                        <div className="grid grid-cols-2 gap-2.5 border-t border-soft-beige/80 bg-off-white p-3.5">
                          <PrimaryButton
                            variant="secondary"
                            size="sm"
                            disabled={!cert.previewImageUrl}
                            onClick={() => onViewImage(idx)}
                          >
                            <Eye className="h-4 w-4" aria-hidden="true" />
                            <span>View</span>
                          </PrimaryButton>

                          <PrimaryButton
                            variant="primary"
                            size="sm"
                            onClick={() => downloadFile(cert.fileUrl, cert.downloadName)}
                          >
                            <Download className="h-4 w-4" aria-hidden="true" />
                            <span>Download</span>
                          </PrimaryButton>
                        </div>
                      </article>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {totalDots > 1 && (
              <div className="mt-7 flex items-center justify-between gap-4 sm:justify-center">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={safeIndex === 0}
                  aria-label="Sertifikat sebelumnya"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-soft-beige bg-off-white text-charcoal shadow-xs transition-all duration-200 hover:border-muted-gold disabled:pointer-events-none disabled:opacity-35 sm:hidden"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <div
                  className="flex flex-wrap items-center justify-center gap-1"
                  role="tablist"
                  aria-label="Navigasi halaman sertifikat"
                >
                  {Array.from({ length: totalDots }).map((_, dotIdx) => {
                    const isActive = dotIdx === safeIndex;
                    return (
                      <button
                        key={dotIdx}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Tampilkan slide sertifikat ${dotIdx + 1}`}
                        onClick={() => setCurrentIndex(dotIdx)}
                        className="inline-flex min-h-[36px] min-w-[24px] items-center justify-center p-1"
                      >
                        <span
                          className={`block h-2 rounded-full transition-all duration-300 ${
                            isActive
                              ? 'w-6 bg-muted-gold'
                              : 'w-2 bg-soft-beige hover:bg-warm-gray/60'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={safeIndex >= maxIndex}
                  aria-label="Sertifikat berikutnya"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-soft-beige bg-off-white text-charcoal shadow-xs transition-all duration-200 hover:border-muted-gold disabled:pointer-events-none disabled:opacity-35 sm:hidden"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
