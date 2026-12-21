import { Link } from 'react-router';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { Instagram, Facebook, Linkedin, Youtube, XIcon } from '../ui/SocialIcons';
import { useSite } from '../../api/hooks';
import { useT } from '../../i18n';
import { NAV } from './Header';

const SOCIAL = { instagram: Instagram, facebook: Facebook, linkedin: Linkedin, x: XIcon, youtube: Youtube };

export default function Footer() {
  const { t, tx } = useT();
  const { data } = useSite();
  const s = data?.settings;
  const c = s?.contact || {};
  const socials = Object.entries(s?.social || {}).filter(([k, v]) => v && SOCIAL[k]);

  return (
    <footer className="relative overflow-hidden bg-anthracite text-white/75">
      <div className="h-1.5 bg-gradient-to-r from-orange via-wheat to-orange" />
      <img src="/brand/amblem.webp" alt="" aria-hidden="true" className="pointer-events-none absolute -top-20 -right-28 w-[460px] opacity-[0.04]" />
      <div className="container-z relative grid grid-cols-2 gap-x-6 gap-y-10 py-14 sm:gap-12 sm:py-16 lg:grid-cols-12">
        <div className="col-span-2 lg:col-span-4">
          <img src="/brand/logo-light.webp" alt="ZONMEK A.Ş." className="h-10 w-auto" />
          <p className="mt-3 font-script text-3xl text-wheat">Mayasında Emek Var.</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{t('footer.about')}</p>
          {socials.length > 0 && (
            <div className="mt-6 flex gap-2">
              {socials.map(([k, url]) => {
                const I = SOCIAL[k];
                return (
                  <a key={k} href={url} target="_blank" rel="noopener noreferrer" aria-label={k} className="grid size-10 place-items-center rounded-full bg-white/5 transition hover:-translate-y-1 hover:bg-orange hover:text-white">
                    <I className="size-[18px]" />
                  </a>
                );
              })}
            </div>
          )}
        </div>

        <div className="col-span-1 lg:col-span-2">
          <h3 className="text-sm font-bold tracking-widest text-white uppercase">{t('footer.quick')}</h3>
          <ul className="mt-4 space-y-1 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="inline-block py-1.5 transition hover:translate-x-1 hover:text-wheat">
                  {t(`nav.${n.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-1 lg:col-span-3">
          <h3 className="text-sm font-bold tracking-widest text-white uppercase">{t('nav.sectors')}</h3>
          <ul className="mt-4 space-y-1 text-sm">
            {(data?.sectors || []).map((sec) => (
              <li key={sec._id}>
                <Link to={`/hizmet-noktalari#${sec.slug}`} className="inline-block py-1.5 transition hover:translate-x-1 hover:text-wheat">
                  {tx(sec.title)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-3">
          <h3 className="text-sm font-bold tracking-widest text-white uppercase">{t('nav.contact')}</h3>
          <ul className="mt-5 space-y-4 text-sm">
            {tx(c.address) && (
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-orange" /> {tx(c.address)}
              </li>
            )}
            {c.phone && (
              <li>
                <a href={`tel:${c.phone.replace(/[^\d+]/g, '')}`} className="flex gap-3 transition hover:text-wheat">
                  <Phone className="mt-0.5 size-4 shrink-0 text-orange" /> {c.phone}
                </a>
              </li>
            )}
            {c.email && (
              <li>
                <a href={`mailto:${c.email}`} className="flex gap-3 transition hover:text-wheat">
                  <Mail className="mt-0.5 size-4 shrink-0 text-orange" /> {c.email}
                </a>
              </li>
            )}
            {tx(c.workingHours) && (
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-orange" /> {tx(c.workingHours)}
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-z flex flex-col items-center justify-between gap-3 py-6 text-xs sm:flex-row">
          <p>
            © {new Date().getFullYear()} ZONMEK A.Ş. {t('footer.rights')}
          </p>
          <div className="flex gap-6">
            <Link to="/kvkk" className="inline-block py-2 hover:text-wheat">{t('footer.kvkk')}</Link>
            <Link to="/cerez-politikasi" className="inline-block py-2 hover:text-wheat">{t('footer.cookies')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
