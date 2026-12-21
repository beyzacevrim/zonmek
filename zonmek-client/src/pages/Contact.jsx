import { MapPin, Phone, Mail, Clock, MessageCircle, ArrowUpRight, Navigation } from 'lucide-react';
import { useSite } from '../api/hooks';
import { useT } from '../i18n';
import Seo from '../components/ui/Seo';
import PageHero from '../components/ui/PageHero';
import Reveal from '../components/ui/Reveal';
import LeadForm from '../components/ui/LeadForm';
import WarmCard from '../components/ui/WarmCard';
import { Instagram, Facebook, Linkedin, Youtube, XIcon } from '../components/ui/SocialIcons';

const SOCIAL = { instagram: Instagram, facebook: Facebook, linkedin: Linkedin, x: XIcon, youtube: Youtube };

/** Hızlı iletişim kartı: üzerine gelince ikon dolar, alttan turuncu çizgi akar */
function ActionCard({ I, label, value, extra, href, cta, external, delay }) {
  const As = href ? 'a' : 'div';
  return (
    <Reveal delay={delay} className="h-full">
      <WarmCard
        as={As}
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className="group card relative flex h-full flex-col overflow-hidden p-6 transition-all duration-500 hover:-translate-y-2 hover:border-orange/40 hover:shadow-warm sm:p-7"
      >
        <div className="relative z-[2] flex items-start justify-between">
          <span className="grid size-14 place-items-center rounded-2xl bg-orange/10 text-orange transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-orange group-hover:text-white group-hover:shadow-[0_10px_30px_-8px_rgba(245,124,0,0.7)]">
            <I className="size-6" />
          </span>
          {href && (
            <ArrowUpRight className="size-5 text-muted transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange" />
          )}
        </div>
        <span className="relative z-[2] mt-6 text-xs font-bold tracking-widest text-muted uppercase">{label}</span>
        <span className="relative z-[2] mt-1.5 text-lg leading-snug font-bold break-words">{value}</span>
        {extra && <span className="relative z-[2] mt-1 text-sm text-muted">{extra}</span>}
        {cta && <span className="relative z-[2] mt-auto pt-5 text-sm font-semibold text-orange">{cta} →</span>}
        <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-linear-to-r from-orange to-wheat transition-transform duration-500 group-hover:scale-x-100" />
      </WarmCard>
    </Reveal>
  );
}

export default function Contact() {
  const { data } = useSite();
  const { t, tx } = useT();
  const s = data?.settings || {};
  const c = s.contact || {};
  const address = tx(c.address);
  const hours = tx(c.workingHours);
  const wa = (c.whatsapp || '').replace(/\D/g, '');
  const directions = address ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(c.address?.tr || address)}` : null;
  const socials = Object.entries(s.social || {}).filter(([k, v]) => v && SOCIAL[k]);

  const actions = [
    c.phone && {
      I: Phone,
      label: t('common.phone'),
      value: c.phone,
      extra: c.phone2,
      href: `tel:${c.phone.replace(/[^\d+]/g, '')}`,
      cta: t('contact.call'),
    },
    c.email && { I: Mail, label: t('common.email'), value: c.email, href: `mailto:${c.email}`, cta: t('contact.write') },
    wa && { I: MessageCircle, label: 'WhatsApp', value: `+${wa}`, href: `https://wa.me/${wa}`, cta: t('contact.whatsapp'), external: true },
    address && { I: MapPin, label: t('common.address'), value: address, href: directions, cta: t('contact.directions'), external: true },
  ].filter(Boolean);

  return (
    <>
      <Seo title={t('nav.contact')} description={t('contact.lead')} />
      <PageHero eyebrow={t('contact.eyebrow')} title={t('contact.title')} lead={t('contact.lead')} image={s.about?.image} />

      {/* Hızlı iletişim kartları: başlık alanının üzerine taşar */}
      {actions.length > 0 && (
        <section className="relative z-10 -mt-14 sm:-mt-16">
          <div
            className={`container-z grid gap-4 sm:grid-cols-2 ${actions.length >= 3 ? 'lg:grid-cols-3' : ''} ${actions.length >= 4 ? 'xl:grid-cols-4' : ''}`}
          >
            {actions.map((a, i) => (
              <ActionCard key={a.label} {...a} delay={i * 0.08} />
            ))}
          </div>
        </section>
      )}

      <section className="py-20 sm:py-24">
        <div className="container-z grid gap-8 lg:grid-cols-12">
          {/* Sıcak bilgi paneli */}
          <Reveal className="lg:col-span-5">
            <div className="relative isolate flex h-full flex-col overflow-hidden rounded-[2rem] bg-linear-to-br from-crust via-crust to-orange-deep p-8 text-white shadow-warm sm:p-10">
              <img
                src="/brand/amblem.webp"
                alt=""
                aria-hidden="true"
                className="animate-spin-slow pointer-events-none absolute -right-24 -bottom-24 -z-10 w-[380px] opacity-[0.08]"
              />
              <div className="absolute -top-20 -left-20 -z-10 size-72 rounded-full bg-orange/30 blur-[90px]" />
              <img src="/brand/logo-light.webp" alt="ZONMEK A.Ş." className="h-10 w-auto self-start" />
              <p className="mt-4 font-script text-4xl text-wheat">Mayasında Emek Var.</p>
              <p className="mt-4 max-w-sm leading-relaxed text-white/75">{t('contact.formLead')}</p>

              <div className="mt-8 space-y-5">
                {hours && (
                  <div className="flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-wheat ring-1 ring-white/15">
                      <Clock className="size-5" />
                    </span>
                    <span>
                      <span className="block text-xs font-bold tracking-widest text-white/60 uppercase">{t('common.hours')}</span>
                      <span className="mt-1 block font-semibold">{hours}</span>
                    </span>
                  </div>
                )}
                {address && (
                  <div className="flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-wheat ring-1 ring-white/15">
                      <MapPin className="size-5" />
                    </span>
                    <span>
                      <span className="block text-xs font-bold tracking-widest text-white/60 uppercase">{t('contact.visit')}</span>
                      <span className="mt-1 block font-semibold">{address}</span>
                    </span>
                  </div>
                )}
              </div>

              {socials.length > 0 && (
                <div className="mt-8">
                  <span className="text-xs font-bold tracking-widest text-white/60 uppercase">{t('contact.follow')}</span>
                  <div className="mt-3 flex gap-2">
                    {socials.map(([k, url]) => {
                      const I = SOCIAL[k];
                      return (
                        <a
                          key={k}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={k}
                          className="grid size-11 place-items-center rounded-full bg-white/10 transition hover:-translate-y-1 hover:bg-wheat hover:text-anthracite"
                        >
                          <I className="size-[18px]" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

              {c.phone && (
                <div className="mt-auto pt-10">
                  <a
                    href={`tel:${c.phone.replace(/[^\d+]/g, '')}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 transition hover:bg-white hover:text-anthracite"
                  >
                    <span>
                      <span className="block text-xs font-bold tracking-widest uppercase opacity-70">{t('contact.call')}</span>
                      <span className="font-display text-2xl font-extrabold">{c.phone}</span>
                    </span>
                    <span className="grid size-12 place-items-center rounded-full bg-orange text-white transition-transform duration-500 group-hover:rotate-12">
                      <Phone className="size-5" />
                    </span>
                  </a>
                </div>
              )}
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1} className="card p-6 sm:p-10 lg:col-span-7">
            <span className="eyebrow">{t('contact.eyebrow')}</span>
            <h2 className="mt-3 text-3xl font-extrabold">{t('contact.formTitle')}</h2>
            <div className="mt-8">
              <LeadForm mode="contact" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Harita + üzerinde adres kartı */}
      {c.mapEmbedUrl && (
        <section className="pb-24">
          <div className="container-z">
            <Reveal className="group relative overflow-hidden rounded-[2rem] border border-line shadow-soft">
              <iframe
                title={t('common.address')}
                src={c.mapEmbedUrl}
                className="h-[460px] w-full grayscale-[35%] transition duration-700 group-hover:grayscale-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                sandbox="allow-scripts allow-same-origin allow-popups"
              />
              {address && (
                <div className="absolute bottom-4 left-4 max-w-sm rounded-2xl bg-surface/95 p-5 shadow-warm backdrop-blur sm:bottom-6 sm:left-6">
                  <div className="flex gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-orange text-white">
                      <MapPin className="size-5" />
                    </span>
                    <div>
                      <p className="font-bold">ZONMEK A.Ş.</p>
                      <p className="mt-0.5 text-sm text-muted">{address}</p>
                    </div>
                  </div>
                  {directions && (
                    <a
                      href={directions}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-orange px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-orange-deep"
                    >
                      <Navigation className="size-4" /> {t('contact.directions')}
                    </a>
                  )}
                </div>
              )}
            </Reveal>
          </div>
        </section>
      )}
    </>
  );
}
