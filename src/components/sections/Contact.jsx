import { Mail, MessageCircle, ArrowUpRight } from 'lucide-react';
import { profile } from '../../data/profile';
import ScrollReveal from '../common/ScrollReveal';
import SectionHeading from '../common/SectionHeading';
import { LinkedInIcon } from '../common/TechLogo';

export default function Contact() {
  const { contact } = profile;

  const contactMethods = [
    {
      name: 'WhatsApp',
      value: contact.whatsappDisplay,
      description: 'Hubungi langsung melalui pesan WhatsApp untuk diskusi cepat.',
      href: contact.whatsappUrl,
      icon: MessageCircle,
      external: true,
    },
    {
      name: 'LinkedIn',
      value: contact.linkedinDisplay,
      description: 'Lihat profil profesional dan riwayat jaringan kerja di LinkedIn.',
      href: contact.linkedinUrl,
      icon: LinkedInIcon,
      external: true,
    },
    {
      name: 'Email',
      value: contact.email,
      description: 'Kirimkan undangan wawancara, penawaran kerja, atau kolaborasi.',
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${contact.email}&su=${encodeURIComponent('Kontak Portofolio - Peluang Kerja / Kolaborasi')}`,
      icon: Mail,
      external: true,
    },
  ];

  return (
    <section id="contact" className="bg-cream py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            number="07"
            label="Contact Me"
            title="Let's Work"
            accentTitle="Together"
            description="Terbuka untuk kesempatan kerja, kolaborasi, dan pengalaman baru. Jangan ragu untuk menghubungi saya."
          />
        </ScrollReveal>

        <div className="grid gap-5 md:grid-cols-3">
          {contactMethods.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.name} delay={idx * 0.06}>
                <a
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-soft-beige bg-off-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-muted-gold hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-soft-beige bg-cream text-muted-gold">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-warm-gray transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-charcoal"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-5 text-lg font-semibold text-charcoal">{item.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-warm-gray">
                      {item.description}
                    </p>
                  </div>

                  <p className="mt-5 border-t border-soft-beige/80 pt-4 text-sm font-medium text-charcoal break-all">
                    {item.value}
                  </p>
                </a>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
