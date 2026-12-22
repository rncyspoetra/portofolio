import { projects } from '../../data/projects';
import ProjectCard from '../common/ProjectCard';
import ScrollReveal from '../common/ScrollReveal';
import SectionHeading from '../common/SectionHeading';

export default function Projects({ onOpenProject }) {
  return (
    <section id="projects" className="border-b border-soft-beige bg-cream py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            number="06"
            label="Projects"
            title="Proyek"
            accentTitle="Terpilih"
            description="Kumpulan proyek pengembangan web, analisis data Excel, dan otomasi alur kerja berbasis AI yang pernah dikerjakan."
          />
        </ScrollReveal>

        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project, idx) => (
            <ScrollReveal key={project.id} delay={(idx % 2) * 0.06}>
              <ProjectCard project={project} onOpen={onOpenProject} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
