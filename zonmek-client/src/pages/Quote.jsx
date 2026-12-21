import { useSearchParams } from 'react-router';
import { useT } from '../i18n';
import { useSite } from '../api/hooks';
import Seo from '../components/ui/Seo';
import PageHero from '../components/ui/PageHero';
import Reveal from '../components/ui/Reveal';
import LeadForm from '../components/ui/LeadForm';
import { Phone, Mail } from 'lucide-react';

export default function Quote() {
  const { t } = useT();
  const [params] = useSearchParams();
  const { data } = useSite();
  const c = data?.settings?.contact || {};
  const steps = t('quote.steps');
  return (
    <>
      <Seo title={t('nav.quote')} description={t('quote.lead')} />
      <PageHero eyebrow={t('quote.eyebrow')} title={t('quote.title')} lead={t('quote.lead')} image={data?.sectors?.[0]?.image} />
      <section className="py-20 sm:py-24">
        <div className="container-z grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-4">
              {Array.isArray(steps) &&
                steps.map((s, i) => (
                  <Reveal key={i} delay={i * 0.1}>
                    <div className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-orange/40 hover:shadow-warm">
                      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-orange font-display text-lg font-extrabold text-white transition-transform group-hover:scale-110">{i + 1}</span>
                      <span className="font-semibold">{s}</span>
                    </div>
                  </Reveal>
                ))}
              <Reveal delay={0.3} className="rounded-2xl bg-linear-to-br from-crust to-orange-deep p-6 text-white shadow-warm">
                <p className="font-script text-3xl text-wheat">Mayasında Emek Var.</p>
                {c.phone && (
                  <a href={`tel:${c.phone.replace(/[^\d+]/g, '')}`} className="mt-4 flex items-center gap-3 text-sm hover:text-wheat">
                    <Phone className="size-4 text-wheat" /> {c.phone}
                  </a>
                )}
                {c.email && (
                  <a href={`mailto:${c.email}`} className="mt-2 flex items-center gap-3 text-sm hover:text-wheat">
                    <Mail className="size-4 text-wheat" /> {c.email}
                  </a>
                )}
              </Reveal>
            </div>
          </aside>
          <Reveal className="card p-6 sm:p-10 lg:col-span-8">
            <LeadForm mode="quote" defaultProduct={params.get('urun') || undefined} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
