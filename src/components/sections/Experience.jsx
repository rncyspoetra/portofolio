import { experienceCategories } from '../../data/experiences';
import ScrollReveal from '../common/ScrollReveal';
import SectionHeading from '../common/SectionHeading';

export default function Experience() {
  return (
    <section id="experience" className="border-b border-soft-beige bg-cream py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            number="04"
            label="Experience"
            title="Pengalaman Kerja,"
            accentTitle="Proyek & Pelatihan"
          />
        </ScrollReveal>

        <div className="space-y-12">
          {experienceCategories.map((category, catIdx) => (
            <ScrollReveal key={category.id} delay={catIdx * 0.06}>
              <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <h3 className="text-lg font-semibold text-charcoal sticky top-24">
                    {category.categoryLabel}
                  </h3>
                </div>

                <div className="lg:col-span-8">
                  <div className="relative space-y-6 border-l border-soft-beige pl-6 sm:pl-8">
                    {category.items.map((item) => (
                      <article
                        key={item.title}
                        className="relative rounded-2xl border border-soft-beige bg-off-white p-6 transition-colors hover:border-muted-gold/70"
                      >
                        <span
                          className="absolute -left-[31px] sm:-left-[39px] top-7 h-3 w-3 rounded-full border-2 border-cream bg-muted-gold"
                          aria-hidden="true"
                        />

                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <h4 className="text-lg font-semibold text-charcoal">
                              {item.title}
                            </h4>
                            {item.subtitle && (
                              <p className="mt-0.5 text-sm font-medium text-muted-gold-text">
                                {item.subtitle}
                              </p>
                            )}
                          </div>
                          <span className="rounded-md bg-sand px-2.5 py-1 text-xs font-medium text-charcoal">
                            {item.period}
                          </span>
                        </div>

                        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-warm-gray">
                          {item.points.map((point, pIdx) => (
                            <li key={pIdx} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-gold/80"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
