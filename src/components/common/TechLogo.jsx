export function LinkedInIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export default function TechLogo({ iconKey, className = 'w-7 h-7' }) {
  switch (iconKey) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="#087EA4" />
          <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="#087EA4" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="3.8"
            stroke="#087EA4"
            strokeWidth="1.5"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="3.8"
            stroke="#087EA4"
            strokeWidth="1.5"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <path
            d="M11.2 17.5c0 1.3-.8 2-2.1 2-.9 0-1.6-.4-2-1.1l1.1-.7c.2.4.5.6.9.6.4 0 .7-.2.7-.8v-4.2h1.4v4.2Zm6.6-.2c0 1.4-1 2.2-2.5 2.2-1.3 0-2.2-.6-2.7-1.5l1.1-.7c.3.6.8.9 1.5.9.7 0 1.1-.3 1.1-.8 0-.5-.4-.7-1.3-1.1l-.5-.2c-1.2-.5-1.9-1.1-1.9-2.3 0-1.2 1-2.1 2.4-2.1 1.1 0 1.9.4 2.3 1.3l-1.1.7c-.2-.4-.6-.6-1.1-.6-.5 0-.9.3-.9.7 0 .5.3.7 1.1 1l.5.2c1.4.6 2.1 1.2 2.1 2.3Z"
            fill="#242424"
          />
        </svg>
      );
    case 'bootstrap':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="3" width="20" height="18" rx="4" fill="#7952B3" />
          <path
            d="M8.5 7.5h4.1c1.7 0 2.8.8 2.8 2.1 0 .9-.6 1.6-1.5 1.9v.1c1.1.2 1.9 1 1.9 2.2 0 1.6-1.2 2.5-3.1 2.5H8.5V7.5Zm1.7 3.6h2.1c.9 0 1.4-.4 1.4-1.1s-.5-1.1-1.4-1.1h-2.1v2.2Zm0 3.8h2.3c1 0 1.6-.4 1.6-1.2s-.6-1.2-1.6-1.2h-2.3v2.4Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'tailwindcss':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-.67 2.17-.92 3.5-.75.76.19 1.31.74 1.91 1.35C13.39 11.6 14.53 12.75 17 12.75c2.67 0 4.33-1.33 5-4-1 .67-2.17.92-3.5.75-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-.67 2.17-.92 3.5-.75.76.19 1.31.74 1.91 1.35C8.39 17.6 9.53 18.75 12 18.75c2.67 0 4.33-1.33 5-4-1 .67-2.17.92-3.5.75-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12Z"
            fill="#06B6D4"
          />
        </svg>
      );
    case 'express':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="3" fill="#242424" />
          <text
            x="12"
            y="15"
            textAnchor="middle"
            fill="#FAF8F3"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            ex
          </text>
        </svg>
      );
    case 'laravel':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M4 6.5 8.5 4l4.5 2.5v5l4.5-2.5L21 11v5l-8.5 4.8L4 16V6.5Z"
            stroke="#FF2D20"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M8.5 4v10.2L17 9M12.5 20.8V11.5L4 6.5" stroke="#FF2D20" strokeWidth="1.4" />
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10.5" ry="6.5" fill="#777BB4" />
          <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.5"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            php
          </text>
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" stroke="#00758F" strokeWidth="1.7" />
          <path
            d="M4.5 6.5v11c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-11"
            stroke="#00758F"
            strokeWidth="1.7"
          />
          <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" stroke="#F29111" strokeWidth="1.6" />
        </svg>
      );
    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M13.5 3 5.5 13.5h6.5L10.5 21l8-10.5H12L13.5 3Z"
            fill="#3ECF8E"
            stroke="#249E69"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect
            x="12"
            y="2.5"
            width="13.4"
            height="13.4"
            rx="2.5"
            transform="rotate(45 12 2.5)"
            fill="#F05032"
          />
          <circle cx="12" cy="9" r="1.4" fill="#FFFFFF" />
          <circle cx="12" cy="15.5" r="1.4" fill="#FFFFFF" />
          <circle cx="15.5" cy="12" r="1.4" fill="#FFFFFF" />
          <path d="M12 9v6.5M12 9l3.5 3" stroke="#FFFFFF" strokeWidth="1.4" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.475 2 2 6.475 2 12c0 4.425 2.862 8.162 6.837 9.487.5.088.688-.212.688-.475 0-.237-.013-1.025-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.287-.6-1.175-1.025-1.412-.35-.188-.85-.65-.013-.663.788-.012 1.35.725 1.538 1.025.9 1.512 2.337 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.087.387-1.987 1.025-2.687-.1-.25-.45-1.275.1-2.65 0 0 .837-.263 2.75 1.025a9.42 9.42 0 0 1 2.5-.338c.85 0 1.7.113 2.5.338 1.912-1.3 2.75-1.025 2.75-1.025.55 1.375.2 2.4.1 2.65.637.7 1.025 1.588 1.025 2.688 0 3.837-2.338 4.687-4.563 4.937.363.313.675.913.675 1.85 0 1.338-.012 2.413-.012 2.75 0 .263.187.575.687.475A10.014 10.014 0 0 0 22 12c0-5.525-4.475-10-10-10Z"
            fill="#242424"
          />
        </svg>
      );
    case 'postman':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
          <path d="M8.5 14.5 15.5 7.5M12 11l3 3" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="10" cy="13" r="1.5" fill="#FFFFFF" />
        </svg>
      );
    case 'excel':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="4" y="3" width="16" height="18" rx="2.5" fill="#1D6F42" />
          <path d="M13 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5V3Z" fill="#21A366" />
          <path
            d="m7.8 9 3.4 6m0-6-3.4 6"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'word':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="4" y="3" width="16" height="18" rx="2.5" fill="#185ABD" />
          <path d="M13 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5V3Z" fill="#2B7CD3" />
          <path
            d="m6.8 9.2 1.4 5.6 1.5-4.2 1.5 4.2 1.4-5.6"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'canva':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#00C4CC" />
          <path
            d="M15 9.2c-.8-.6-1.9-.9-3-.7-2 .3-3.4 1.9-3.4 3.9 0 2 1.4 3.4 3.3 3.4 1.2 0 2.3-.5 3-1.4"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return (
        <span className="inline-flex w-7 h-7 items-center justify-center rounded bg-sand text-xs font-semibold text-charcoal">
          {iconKey?.slice(0, 2).toUpperCase()}
        </span>
      );
  }
}
