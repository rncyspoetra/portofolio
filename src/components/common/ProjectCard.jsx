import { ArrowUpRight } from 'lucide-react';
import PrimaryButton from './PrimaryButton';

export default function ProjectCard({ project, onOpen }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-soft-beige bg-off-white transition-all duration-300 hover:-translate-y-1 hover:border-muted-gold/70 hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand border-b border-soft-beige/70">
        <img
          src={project.cover}
          alt={project.coverAlt}
          width={640}
          height={400}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3.5 top-3.5 rounded-md bg-charcoal/85 px-2.5 py-1 font-mono text-xs font-medium text-cream backdrop-blur-xs">
          {project.number}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-gold-text">
          {project.category}
        </p>

        <h3 className="mt-2 text-xl font-semibold text-charcoal leading-snug">
          {project.name}
        </h3>

        <p className="mt-2.5 flex-1 text-sm text-warm-gray leading-relaxed">
          {project.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-soft-beige bg-cream px-2.5 py-1 text-xs font-medium text-charcoal/85"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-soft-beige/70">
          <PrimaryButton
            variant="secondary"
            size="sm"
            onClick={() => onOpen(project)}
            className="w-full justify-between"
          >
            <span>Lihat Detail</span>
            <ArrowUpRight className="h-4 w-4 text-muted-gold" aria-hidden="true" />
          </PrimaryButton>
        </div>
      </div>
    </article>
  );
}
