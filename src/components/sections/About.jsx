import { Code2, Database, FileText, Workflow } from 'lucide-react';
import { profile } from '../../data/profile';
import ScrollReveal from '../common/ScrollReveal';
import SectionHeading from '../common/SectionHeading';

const highlightIcons = [Code2, Database, FileText, Workflow];

export default function About() {
  return (
    <section id="about" className="border-b border-soft-beige bg-sand/55 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            number="01"
            label="About Me"
            title="Latar Belakang &"
            accentTitle="Kompetensi"
          />
        </ScrollReveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <ScrollReveal delay={0.08} className="lg:col-span-7">
            <div className="space-y-4 text-base leading-relaxed text-charcoal/90">
              {profile.about.paragraphs.map((paragraph, index) => (
                <p key={index} className={index === 0 ? 'text-lg font-medium text-charcoal' : ''}>
                  {paragraph}
                </p>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.14} className="lg:col-span-5">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {profile.about.highlights.map((item, idx) => {
                const Icon = highlightIcons[idx % highlightIcons.length];
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-soft-beige bg-off-white px-4 py-3 transition-colors hover:border-muted-gold/70"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cream border border-soft-beige text-muted-gold">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-charcoal">{item.title}</h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-warm-gray">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
