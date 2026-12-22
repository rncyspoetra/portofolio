import { Mail, MessageCircle } from 'lucide-react';
import { navigationItems, profile } from '../../data/profile';
import { scrollToSection } from '../../lib/utils';
import { LinkedInIcon } from '../common/TechLogo';

export default function Footer() {
  const quickLinks = navigationItems.slice(0, 6);

  return (
    <footer className="border-t border-soft-beige bg-sand/70">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-semibold text-charcoal">{profile.fullName}</p>
            <p className="mt-1 text-sm text-warm-gray">{profile.headline}</p>
          </div>

          <nav aria-label="Navigasi footer" className="flex flex-wrap gap-x-5 gap-y-2">
            {quickLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className="inline-flex min-h-[44px] items-center text-sm text-warm-gray transition-colors hover:text-charcoal"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={profile.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Bagas Adi"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-soft-beige bg-off-white text-charcoal transition-colors hover:border-muted-gold hover:text-muted-gold"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Bagas Adi"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-soft-beige bg-off-white text-charcoal transition-colors hover:border-muted-gold hover:text-muted-gold"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.contact.email}&su=${encodeURIComponent('Kontak Portofolio - Peluang Kerja / Kolaborasi')}`}
              aria-label="Email Bagas Adi"
              target="_blank"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-soft-beige bg-off-white text-charcoal transition-colors hover:border-muted-gold hover:text-muted-gold"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-soft-beige pt-6 text-xs text-warm-gray sm:flex sm:items-center sm:justify-between">
          <p>© 2026 {profile.fullName}. All Rights Reserved.</p>
          <p className="mt-2 sm:mt-0">Minimalist Editorial Portfolio</p>
        </div>
      </div>
    </footer >
  );
}
