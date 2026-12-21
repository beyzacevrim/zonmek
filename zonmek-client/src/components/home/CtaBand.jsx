import { Phone } from 'lucide-react';
import { useSite } from '../../api/hooks';
import { useT } from '../../i18n';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';

export default function CtaBand() {
  const { data } = useSite();
  const { t, tx } = useT();
  const h = data?.settings?.home;
  const phone = data?.settings?.contact?.phone;
  return (
    <section className="py-20">
      <div className="container-z">
        <Reveal>
          <div className="group relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-orange via-orange-deep to-crust px-8 py-14 text-white shadow-warm sm:px-14 sm:py-16">
            <img src="/brand/amblem.webp" alt="" aria-hidden="true" className="absolute -top-16 -right-16 -z-10 w-80 opacity-15 transition-transform duration-[2s] group-hover:rotate-45" />
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_120%,rgba(246,196,83,0.45),transparent_50%)]" />
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-3xl leading-tight font-extrabold sm:text-4xl">{tx(h?.ctaTitle) || t('quote.title')}</h2>
                <p className="mt-4 text-lg text-white/85">{tx(h?.ctaText)}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button to="/teklif-al" variant="dark" arrow>
                  {t('common.requestQuote')}
                </Button>
                {phone && (
                  <Button href={`tel:${phone.replace(/[^\d+]/g, '')}`} variant="ghostLight">
                    <Phone className="size-4" /> {phone}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
