import { GraduationCap, Award, Calendar } from 'lucide-react';
import { profile } from '../../data/profile';
import ScrollReveal from '../common/ScrollReveal';
import SectionHeading from '../common/SectionHeading';

export default function Education() {
  const { education, photos } = profile;

  return (
    <section id="education" className="border-b border-soft-beige bg-cream py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            number="02"
            label="Education"
            title="Riwayat"
            accentTitle="Pendidikan"
          />
        </ScrollReveal>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <ScrollReveal delay={0.08} className="hidden lg:block lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-soft-beige bg-sand shadow-sm">
              <img
                src={photos.graduation}
                alt={photos.graduationAlt}
                loading="lazy"
                decoding="async"
                width={480}
                height={560}
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.14} className="lg:col-span-7">
            <div className="rounded-2xl border border-soft-beige bg-off-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-soft-beige pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cream border border-soft-beige text-muted-gold">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-charcoal">
                      {education.institution}
                    </h3>
                    <p className="text-sm font-medium text-warm-gray">{education.degree}</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-lg border border-soft-beige bg-cream px-3 py-1.5 text-xs font-medium text-charcoal">
                  <Calendar className="h-3.5 w-3.5 text-muted-gold" aria-hidden="true" />
                  <span>{education.period}</span>
                </span>
              </div>

              <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-sand px-3.5 py-2 text-sm font-semibold text-charcoal">
                <Award className="h-4 w-4 text-muted-gold" aria-hidden="true" />
                <span>IPK: {education.gpa}</span>
              </div>

              <p className="mt-5 text-base leading-relaxed text-warm-gray">
                {education.description}
              </p>

              <div className="mt-6 pt-5 border-t border-soft-beige/80">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-warm-gray">
                  Mata Kuliah Relevan
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {education.relevantCourses.map((course) => (
                    <span
                      key={course}
                      className="rounded-lg border border-soft-beige bg-cream px-3 py-1.5 text-sm font-medium text-charcoal"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
