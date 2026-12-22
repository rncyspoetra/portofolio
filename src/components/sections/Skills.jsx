import { technicalSkillGroups, professionalSkills } from '../../data/skills';
import ScrollReveal from '../common/ScrollReveal';
import SectionHeading from '../common/SectionHeading';
import SkillCard from '../common/SkillCard';

export default function Skills() {
  return (
    <section id="skills" className="border-b border-soft-beige bg-sand/55 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            number="03"
            label="Skills"
            title="Kompetensi Teknis &"
            accentTitle="Profesional"
            description="Teknologi dan keahlian kerja yang digunakan dalam pengembangan aplikasi, pengelolaan data, serta administrasi operasional."
          />
        </ScrollReveal>

        <div className="space-y-10">
          {/* A. Technical Skills */}
          <div className="space-y-8">
            <h3 className="text-lg font-semibold text-charcoal border-b border-soft-beige pb-3">
              A. Technical Skills
            </h3>

            <div className="grid gap-8 md:grid-cols-2">
              {technicalSkillGroups.map((group, idx) => (
                <ScrollReveal key={group.category} delay={idx * 0.05}>
                  <div>
                    <h4 className="mb-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-warm-gray">
                      {group.category}
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {group.items.map((skill) => (
                        <SkillCard
                          key={skill.name}
                          name={skill.name}
                          iconKey={skill.iconKey}
                        />
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* B. Professional Skills */}
          <ScrollReveal delay={0.12}>
            <div className="rounded-2xl border border-soft-beige bg-off-white p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-charcoal">
                B. Professional Skills
              </h3>
              <p className="mt-1.5 text-sm text-warm-gray">
                Keahlian nonteknis yang mendukung efektivitas kolaborasi dan ketelitian kerja.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {professionalSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-soft-beige bg-cream px-4 py-2 text-sm font-medium text-charcoal transition-colors hover:border-muted-gold"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
