export default function SectionHeading({
  number,
  label,
  title,
  accentTitle,
  description,
  align = 'left',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignment} mb-10 md:mb-12`}>
      {(number || label) && (
        <div
          className={`flex items-center gap-3 mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-warm-gray ${
            align === 'center' ? 'justify-center' : ''
          }`}
        >
          {number && <span className="text-muted-gold-text font-mono">{number}</span>}
          {number && label && <span className="h-px w-6 bg-soft-beige" aria-hidden="true" />}
          {label && <span>{label}</span>}
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-charcoal leading-[1.18]">
        {title}{' '}
        {accentTitle && (
          <span className="font-serif italic font-medium text-muted-gold-text">
            {accentTitle}
          </span>
        )}
      </h2>
      {description && (
        <p className="mt-3.5 text-base text-warm-gray leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
