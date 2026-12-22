import { Download, Eye, FileText } from 'lucide-react';
import { certificates } from '../../data/certificates';
import { downloadFile } from '../../lib/utils';
import PrimaryButton from '../common/PrimaryButton';
import ScrollReveal from '../common/ScrollReveal';
import SectionHeading from '../common/SectionHeading';

export default function Certificates({ onViewImage }) {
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
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert, idx) => (
              <ScrollReveal key={cert.id} delay={(idx % 3) * 0.05}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-soft-beige bg-off-white transition-all duration-200 hover:-translate-y-0.5 hover:border-muted-gold/70 hover:shadow-sm">
                  <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-sand border-b border-soft-beige/80">
                    {cert.previewImageUrl ? (
                      <img
                        src={cert.previewImageUrl}
                        alt={`Sertifikat ${cert.name}`}
                        width={640}
                        height={480}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-2 px-4 text-center text-warm-gray">
                        <FileText className="h-8 w-8 text-muted-gold" aria-hidden="true" />
                        <span className="text-xs font-medium">
                          Pratinjau gambar tidak tersedia.
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-gold-text">
                      {cert.issuer}
                    </p>
                    <h3 className="mt-1.5 flex-1 text-base font-semibold leading-snug text-charcoal">
                      {cert.name}
                    </h3>

                    <div className="mt-5 grid grid-cols-2 gap-2.5 pt-4 border-t border-soft-beige/80">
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
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
