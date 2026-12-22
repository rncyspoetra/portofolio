import { useState } from 'react';
import { Download, MessageCircle, AlertCircle, Code2, Workflow, Database } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { profile } from '../../data/profile';
import { downloadFile } from '../../lib/utils';
import PrimaryButton from '../common/PrimaryButton';

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [cvNotice, setCvNotice] = useState(false);

  const handleDownloadCv = () => {
    if (profile.cv.url) {
      downloadFile(profile.cv.url, profile.cv.fileName);
      setCvNotice(false);
    } else {
      setCvNotice((prev) => !prev);
    }
  };

  const motionProps = (delay = 0, y = 16) =>
    prefersReducedMotion
      ? {}
      : {
        initial: { opacity: 0, y },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-soft-beige bg-cream py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Kiri */}
          <div className="lg:col-span-7">
            <m.p
              {...motionProps(0.05, 8)}
              className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-gold-text"
            >
              {profile.greeting}
            </m.p>

            <m.h1
              {...motionProps(0.12, 18)}
              className="mt-3 text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]"
            >
              {profile.fullName}
            </m.h1>

            <m.p
              {...motionProps(0.2, 12)}
              className="mt-4 font-serif text-lg italic text-charcoal/85 sm:text-xl"
            >
              {profile.headline}
            </m.p>

            <m.p
              {...motionProps(0.28, 12)}
              className="mt-6 max-w-2xl text-base leading-relaxed text-warm-gray sm:text-[1.0625rem]"
            >
              {profile.summary}
            </m.p>

            <m.div
              {...motionProps(0.36, 12)}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <PrimaryButton variant="primary" size="lg" onClick={handleDownloadCv}>
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </PrimaryButton>

              <PrimaryButton
                variant="secondary"
                size="lg"
                href={profile.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4 text-muted-gold" aria-hidden="true" />
                <span>Hubungi Saya</span>
              </PrimaryButton>
            </m.div>

            {cvNotice && (
              <div
                role="status"
                className="mt-4 flex max-w-xl items-start gap-2.5 rounded-xl border border-soft-beige bg-sand px-4 py-3 text-xs text-charcoal/90"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-muted-gold" aria-hidden="true" />
                <span>
                  {profile.cv.statusNote} Letakkan file CV PDF di{' '}
                  <code className="rounded bg-off-white px-1.5 py-0.5 font-mono text-[11px]">
                    src/assets/
                  </code>{' '}
                  dan hubungkan pada{' '}
                  <code className="rounded bg-off-white px-1.5 py-0.5 font-mono text-[11px]">
                    src/data/profile.js
                  </code>
                  .
                </span>
              </div>
            )}
          </div>

          {/* Kolom Kanan (disembunyikan pada mobile, komposisi editorial berlapis di desktop) */}
          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={prefersReducedMotion ? false : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[320px] xl:max-w-[350px] py-3">
              {/* Elemen dekoratif abstrak & geometris di belakang foto */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-6 h-52 w-52 rounded-full bg-muted-gold/15 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -left-10 h-44 w-44 rounded-full bg-sand"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3.5 rounded-[1.75rem] border border-muted-gold/25"
              />

              {/* Garis aksen editorial tipis */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-7 left-6 flex items-center gap-2"
              >
                <span className="h-px w-10 bg-muted-gold/60" />
                <span className="h-1.5 w-1.5 rounded-full bg-muted-gold" />
              </div>

              {/* Layered offset background card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 inset-y-3 translate-x-3 translate-y-3 rounded-2xl border border-soft-beige bg-sand/90"
              />

              {/* Frame utama foto dengan mat off-white & subtle shadow */}
              <div className="relative overflow-hidden rounded-2xl border border-soft-beige bg-off-white p-2 shadow-md">
                <div className="overflow-hidden rounded-xl bg-sand">
                  <img
                    src={profile.photos.hero}
                    alt={profile.photos.heroAlt}
                    width={350}
                    height={438}
                    loading="eager"
                    fetchPriority="high"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Floating label: Software Development */}
              <m.div
                aria-hidden="true"
                animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
                transition={
                  prefersReducedMotion
                    ? undefined
                    : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
                }
                className="pointer-events-none absolute -left-10 top-40 flex items-center gap-2 rounded-xl border border-soft-beige bg-off-white/95 px-3 py-2 shadow-sm"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-sand text-muted-gold-text">
                  <Code2 className="h-3.5 w-3.5" />
                </span>
                <span className="text-xs font-semibold text-charcoal whitespace-nowrap">
                  Software Development
                </span>
              </m.div>

              {/* Floating label: AI Automation */}
              <m.div
                aria-hidden="true"
                animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
                transition={
                  prefersReducedMotion
                    ? undefined
                    : { duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }
                }
                className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 flex items-center gap-2 rounded-xl border border-soft-beige bg-off-white/95 px-3 py-2 shadow-sm"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-charcoal text-cream">
                  <Workflow className="h-3.5 w-3.5" />
                </span>
                <span className="text-xs font-semibold text-charcoal whitespace-nowrap">
                  AI Automation
                </span>
              </m.div>

              {/* Floating label: Data & Administration */}
              <m.div
                aria-hidden="true"
                animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
                transition={
                  prefersReducedMotion
                    ? undefined
                    : { duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }
                }
                className="pointer-events-none absolute -left-8 bottom-10 flex items-center gap-2 rounded-xl border border-soft-beige bg-off-white/95 px-3 py-2 shadow-sm"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-sand text-muted-gold-text">
                  <Database className="h-3.5 w-3.5" />
                </span>
                <span className="text-xs font-semibold text-charcoal whitespace-nowrap">
                  Data & Administration
                </span>
              </m.div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
