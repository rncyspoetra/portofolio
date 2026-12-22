import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Loader2,
  X,
  ZoomIn,
  ZoomOut,
  FileWarning,
} from 'lucide-react';
import { AnimatePresence, useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { pdfjsLib } from '../../lib/pdf';
import { downloadFile } from '../../lib/utils';

export default function PdfViewerModal({ documentData, onClose }) {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef(null);
  const closeBtnRef = useRef(null);
  const [pdfDoc, setPdfDoc] = useState(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [scale, setScale] = useState(1.15);
  const [status, setStatus] = useState('loading'); // loading | ready | error

  const isOpen = Boolean(documentData);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setCurrentPage((p) => Math.min(p + 1, numPages || 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentPage((p) => Math.max(p - 1, 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, numPages, onClose]);

  useEffect(() => {
    if (!documentData?.fileUrl) return;

    let cancelled = false;
    let loadingTask = null;

    async function loadPdf() {
      setStatus('loading');
      setCurrentPage(1);
      setScale(1.15);
      setPdfDoc(null);
      try {
        loadingTask = pdfjsLib.getDocument(documentData.fileUrl);
        const doc = await loadingTask.promise;
        if (cancelled) return;
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setStatus('ready');
      } catch {
        if (!cancelled) {
          setStatus('error');
        }
      }
    }

    loadPdf();

    return () => {
      cancelled = true;
      if (loadingTask) {
        loadingTask.destroy().catch(() => {});
      }
    };
  }, [documentData]);

  useEffect(() => {
    if (!pdfDoc || status !== 'ready') return;

    let cancelled = false;
    let renderTask = null;

    async function renderPage() {
      try {
        const page = await pdfDoc.getPage(currentPage);
        if (cancelled) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale });
        const context = canvas.getContext('2d');

        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        const transform = dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null;
        renderTask = page.render({ canvasContext: context, viewport, transform });
        await renderTask.promise;
      } catch {
        // Ignore cancelled render tasks
      }
    }

    renderPage();

    return () => {
      cancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [pdfDoc, currentPage, scale, status]);

  const handleZoomOut = () => setScale((s) => Math.max(0.6, Number((s - 0.15).toFixed(2))));
  const handleZoomIn = () => setScale((s) => Math.min(2.2, Number((s + 0.15).toFixed(2))));

  return (
    <AnimatePresence>
      {isOpen && (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdf-viewer-title"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={prefersReducedMotion ? false : { opacity: 1 }}
          exit={prefersReducedMotion ? false : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/75 p-2 sm:p-5 backdrop-blur-xs"
        >
          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={prefersReducedMotion ? false : { opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-soft-beige bg-cream shadow-xl"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-soft-beige bg-off-white px-4 py-3 sm:px-6">
              <div className="min-w-0 flex-1">
                <h3
                  id="pdf-viewer-title"
                  className="truncate text-base font-semibold text-charcoal sm:text-lg"
                >
                  {documentData.title}
                </h3>
                {documentData.subtitle && (
                  <p className="truncate text-xs text-warm-gray">{documentData.subtitle}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                {/* Page Navigation */}
                <div className="flex items-center rounded-lg border border-soft-beige bg-cream">
                  <button
                    type="button"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage <= 1 || status !== 'ready'}
                    aria-label="Halaman sebelumnya"
                    className="inline-flex h-10 w-10 items-center justify-center text-charcoal disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="px-2 text-xs font-medium text-charcoal tabular-nums">
                    {status === 'ready' ? `${currentPage} / ${numPages}` : '- / -'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrentPage((p) => Math.min(numPages, p + 1))}
                    disabled={currentPage >= numPages || status !== 'ready'}
                    aria-label="Halaman berikutnya"
                    className="inline-flex h-10 w-10 items-center justify-center text-charcoal disabled:opacity-40"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Zoom Controls */}
                <div className="flex items-center rounded-lg border border-soft-beige bg-cream">
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    disabled={scale <= 0.6 || status !== 'ready'}
                    aria-label="Perkecil dokumen"
                    className="inline-flex h-10 w-10 items-center justify-center text-charcoal disabled:opacity-40"
                  >
                    <ZoomOut className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="hidden px-2 text-xs font-medium text-charcoal tabular-nums sm:inline">
                    {Math.round(scale * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={handleZoomIn}
                    disabled={scale >= 2.2 || status !== 'ready'}
                    aria-label="Perbesar dokumen"
                    className="inline-flex h-10 w-10 items-center justify-center text-charcoal disabled:opacity-40"
                  >
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Download */}
                <button
                  type="button"
                  onClick={() => downloadFile(documentData.fileUrl, documentData.downloadName)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-charcoal px-3.5 py-2 text-xs font-medium text-cream transition-colors hover:bg-charcoal/90 sm:text-sm"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Download</span>
                </button>

                {/* Close */}
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup PDF viewer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-soft-beige bg-cream text-charcoal transition-colors hover:border-muted-gold"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Viewer Area */}
            <div className="flex-1 overflow-auto bg-sand/80 p-4 sm:p-6">
              {status === 'loading' && (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-warm-gray">
                  <Loader2 className="h-7 w-7 animate-spin text-muted-gold" aria-hidden="true" />
                  <p className="text-sm font-medium">Memuat dokumen PDF...</p>
                </div>
              )}

              {status === 'error' && (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-warm-gray">
                  <FileWarning className="h-10 w-10 text-muted-gold" aria-hidden="true" />
                  <p className="text-sm font-medium text-charcoal">
                    Dokumen PDF tidak dapat ditampilkan di browser.
                  </p>
                  <button
                    type="button"
                    onClick={() => downloadFile(documentData.fileUrl, documentData.downloadName)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-charcoal px-4 py-2 text-sm font-medium text-cream"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Unduh File PDF</span>
                  </button>
                </div>
              )}

              {status === 'ready' && (
                <div className="flex min-h-full items-start justify-center">
                  <canvas
                    ref={canvasRef}
                    className="rounded-lg border border-soft-beige bg-off-white shadow-md"
                  />
                </div>
              )}
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
