export default function PrimaryButton({
  children,
  variant = 'primary',
  size = 'md',
  href,
  download,
  target,
  rel,
  onClick,
  disabled = false,
  className = '',
  type = 'button',
  title,
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-muted-gold';

  const variantClasses = {
    primary:
      'bg-charcoal text-cream hover:bg-charcoal/90 active:scale-[0.99] shadow-sm disabled:opacity-50',
    secondary:
      'bg-off-white text-charcoal border border-soft-beige hover:border-muted-gold hover:bg-sand/60 active:scale-[0.99] disabled:opacity-50',
    accent:
      'bg-muted-gold text-off-white hover:bg-muted-gold/90 active:scale-[0.99] shadow-sm disabled:opacity-50',
    ghost:
      'bg-transparent text-charcoal hover:bg-sand active:scale-[0.99] disabled:opacity-50',
  };

  const sizeClasses = {
    sm: 'min-h-[44px] px-4 py-2 text-sm',
    md: 'min-h-[44px] px-5 py-2.5 text-sm sm:text-base',
    lg: 'min-h-[48px] px-6 py-3 text-base',
  };

  const classes = `${baseClasses} ${variantClasses[variant] || variantClasses.primary} ${
    sizeClasses[size] || sizeClasses.md
  } ${className}`;

  if (href && !disabled) {
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        className={classes}
        title={title}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      title={title}
      {...props}
    >
      {children}
    </button>
  );
}
