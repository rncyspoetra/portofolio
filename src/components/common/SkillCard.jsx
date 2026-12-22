import TechLogo from './TechLogo';

export default function SkillCard({ name, iconKey }) {
  return (
    <div className="group flex items-center gap-3.5 rounded-xl border border-soft-beige bg-off-white px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-muted-gold/70 hover:shadow-sm">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cream border border-soft-beige/70 transition-transform duration-200 group-hover:scale-105">
        <TechLogo iconKey={iconKey} className="h-6 w-6" />
      </div>
      <span className="text-sm font-medium text-charcoal leading-snug">{name}</span>
    </div>
  );
}
