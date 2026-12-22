import { useEffect, useRef, useState } from 'react';
import { FileText, Loader2 } from 'lucide-react';
import { pdfjsLib } from '../../lib/pdf';

export default function PdfThumbnail({ fileUrl, title }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | loading | ready | error

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '180px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoad || !fileUrl) return;

    let cancelled = false;
    let loadingTask = null;

    async function renderFirstPage() {
      setStatus('loading');
      try {
        loadingTask = pdfjsLib.getDocument(fileUrl);
        const pdf = await loadingTask.promise;
        if (cancelled) return;

        const page = await pdf.getPage(1);
        if (cancelled) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const unscaledViewport = page.getViewport({ scale: 1 });
        const targetWidth = 420;
        const scale = targetWidth / unscaledViewport.width;
        const viewport = page.getViewport({ scale });

        const context = canvas.getContext('2d');
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        await page.render({ canvasContext: context, viewport }).promise;
        if (!cancelled) {
          setStatus('ready');
        }
      } catch {
        if (!cancelled) {
          setStatus('error');
        }
      }
    }

    renderFirstPage();

    return () => {
      cancelled = true;
      if (loadingTask) {
        loadingTask.destroy().catch(() => {});
      }
    };
  }, [shouldLoad, fileUrl]);

  return (
    <div
      ref={containerRef}
      className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-sand border-b border-soft-beige/80"
    >
      <canvas
        ref={canvasRef}
        aria-label={`Pratinjau halaman pertama ${title}`}
        className={`h-full w-full object-contain bg-off-white transition-opacity duration-300 ${
          status === 'ready' ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {(status === 'idle' || status === 'loading') && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-sand/90 text-warm-gray">
          <Loader2 className="h-5 w-5 animate-spin text-muted-gold" aria-hidden="true" />
          <span className="text-xs font-medium">Memuat pratinjau PDF...</span>
        </div>
      )}

      {status === 'error' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-sand px-4 text-center text-warm-gray">
          <FileText className="h-8 w-8 text-muted-gold" aria-hidden="true" />
          <span className="text-xs font-medium">
            Pratinjau tidak tersedia. Gunakan tombol View atau Download.
          </span>
        </div>
      )}
    </div>
  );
}
