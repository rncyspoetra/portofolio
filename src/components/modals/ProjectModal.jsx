import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Eye,
  FileSpreadsheet,
  FileText,
  ZoomIn,
  X,
  ArrowRight,
} from 'lucide-react';
import { AnimatePresence, useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { downloadFile } from '../../lib/utils';
import PrimaryButton from '../common/PrimaryButton';
import ImageLightbox from './ImageLightbox';

export default function ProjectModal({ project, onClose, onOpenPdf }) {
  const prefersReducedMotion = useReducedMotion();
  const closeBtnRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const isOpen = Boolean(project);

  const handleClose = () => {
    setLightboxIndex(null);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && lightboxIndex === null) {
        setLightboxIndex(null);
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, lightboxIndex, onClose]);

  return (
    <>
      <AnimatePresence>
        {isOpen && project && (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={prefersReducedMotion ? false : { opacity: 1 }}
            exit={prefersReducedMotion ? false : { opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/70 p-2 sm:p-5 backdrop-blur-xs"
          >
            <m.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 10 }}
              animate={prefersReducedMotion ? false : { opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[94vh] sm:max-h-[90vh] w-full max-w-[1060px] flex-col overflow-hidden rounded-2xl border border-soft-beige bg-cream shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-soft-beige bg-off-white px-5 py-4 sm:px-8 sm:py-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-gold-text">
                    <span className="font-mono">Project {project.number}</span>
                    <span aria-hidden="true">•</span>
                    <span>{project.category}</span>
                    {project.projectType && (
                      <>
                        <span aria-hidden="true">•</span>
                        <span className="text-warm-gray">{project.projectType}</span>
                      </>
                    )}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="mt-1.5 text-xl font-semibold text-charcoal sm:text-2xl"
                  >
                    {project.name}
                  </h3>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={handleClose}
                  aria-label="Tutup detail proyek"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-soft-beige bg-cream text-charcoal transition-colors hover:border-muted-gold"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
                <div className="space-y-8">
                  {/* 1. Overview & Problem */}
                  <div className="grid gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-8 space-y-3">
                      <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-warm-gray">
                        Project Overview
                      </h4>
                      <p className="text-base leading-relaxed text-charcoal/90">
                        {project.overview}
                      </p>
                      {project.problemObjective && (
                        <div className="rounded-xl border border-soft-beige bg-sand/60 p-4">
                          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-gold-text">
                            Problem & Objective
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-charcoal/90">
                            {project.problemObjective}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Tech Stack */}
                    <div className="lg:col-span-4">
                      <div className="rounded-xl border border-soft-beige bg-off-white p-5">
                        <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-warm-gray">
                          Technology Stack
                        </h4>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-soft-beige bg-cream px-3 py-1.5 text-xs font-medium text-charcoal"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 2. Key Features & Results */}
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="rounded-xl border border-soft-beige bg-off-white p-5 sm:p-6">
                      <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-warm-gray">
                        Key Features
                      </h4>
                      <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-charcoal/90">
                        {project.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span className="mt-0.5 font-mono text-xs font-semibold text-muted-gold-text">
                              0{idx + 1}.
                            </span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-soft-beige bg-off-white p-5 sm:p-6">
                      <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-warm-gray">
                        Results & Implementation
                      </h4>
                      <ul className="mt-4 space-y-3 text-sm leading-relaxed text-charcoal/90">
                        {project.results.map((result, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-muted-gold"
                              aria-hidden="true"
                            />
                            <span>{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* 3. Workflow Diagram (if n8n) */}
                  {project.workflowSteps && (
                    <div className="rounded-2xl border border-soft-beige bg-off-white p-5 sm:p-6">
                      <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-warm-gray">
                        Alur Sistem & Integrasi Workflow
                      </h4>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {project.workflowSteps.map((node, idx) => (
                          <div
                            key={node.step}
                            className="relative flex flex-col justify-between rounded-xl border border-soft-beige bg-cream p-4"
                          >
                            <div>
                              <div className="flex items-center justify-between">
                                <span className="font-mono text-xs font-semibold text-muted-gold-text">
                                  Langkah {node.step}
                                </span>
                                {idx < project.workflowSteps.length - 1 && (
                                  <ArrowRight
                                    className="h-3.5 w-3.5 text-warm-gray"
                                    aria-hidden="true"
                                  />
                                )}
                              </div>
                              <p className="mt-1.5 text-sm font-semibold text-charcoal">
                                {node.actor}
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-warm-gray">
                                {node.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 4. Supporting Documents (PDF Manual Book / Excel .xlsx) */}
                  {project.supportingDocuments && project.supportingDocuments.length > 0 && (
                    <div className="rounded-2xl border border-soft-beige bg-sand/70 p-5 sm:p-6">
                      <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-warm-gray">
                        Supporting Documents
                      </h4>
                      {project.excelNotice && (
                        <p className="mt-2 text-sm text-charcoal/85">{project.excelNotice}</p>
                      )}
                      <div className="mt-4 space-y-3">
                        {project.supportingDocuments.map((doc) => (
                          <div
                            key={doc.title}
                            className="flex flex-col gap-4 rounded-xl border border-soft-beige bg-off-white p-4 sm:flex-row sm:items-center sm:justify-between"
                          >
                            <div className="flex items-start gap-3">
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-soft-beige bg-cream text-muted-gold">
                                {doc.type === 'xlsx' ? (
                                  <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
                                ) : (
                                  <FileText className="h-5 w-5" aria-hidden="true" />
                                )}
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-charcoal">{doc.title}</p>
                                <p className="text-xs text-warm-gray">{doc.description}</p>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                              {doc.type === 'pdf' && (
                                <PrimaryButton
                                  variant="secondary"
                                  size="sm"
                                  onClick={() =>
                                    onOpenPdf({
                                      title: doc.title,
                                      subtitle: project.name,
                                      fileUrl: doc.fileUrl,
                                      downloadName: doc.downloadName,
                                    })
                                  }
                                >
                                  <Eye className="h-4 w-4" aria-hidden="true" />
                                  <span>View Manual Book</span>
                                </PrimaryButton>
                              )}

                              <PrimaryButton
                                variant="primary"
                                size="sm"
                                onClick={() => downloadFile(doc.fileUrl, doc.downloadName)}
                              >
                                <Download className="h-4 w-4" aria-hidden="true" />
                                <span>
                                  {doc.type === 'xlsx'
                                    ? 'Download Excel File (.xlsx)'
                                    : 'Download Manual Book'}
                                </span>
                              </PrimaryButton>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 5. Project Gallery */}
                  {project.gallery && project.gallery.length > 0 && (
                    <div>
                      <div className="mb-4 flex items-center justify-between">
                        <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-warm-gray">
                          Project Gallery
                        </h4>
                        <span className="text-xs text-warm-gray">
                          Klik gambar untuk memperbesar
                        </span>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {project.gallery.map((item, idx) => (
                          <button
                            key={item.src}
                            type="button"
                            onClick={() => setLightboxIndex(idx)}
                            className="group overflow-hidden rounded-xl border border-soft-beige bg-off-white text-left transition-all hover:border-muted-gold hover:shadow-sm"
                          >
                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand border-b border-soft-beige/80">
                              <img
                                src={item.src}
                                alt={item.alt}
                                width={640}
                                height={400}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                              />
                              <span className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-charcoal/75 text-cream opacity-90 transition-opacity group-hover:opacity-100">
                                <ZoomIn className="h-4 w-4" aria-hidden="true" />
                              </span>
                            </div>
                            <p className="px-4 py-3 text-xs font-medium text-charcoal/90 leading-relaxed">
                              {item.caption}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>

      <ImageLightbox
        images={project?.gallery || []}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </>
  );
}
