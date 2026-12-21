import useSWR from 'swr';
import { Link } from 'react-router';
import { Package, Tags, Images, Building2, Inbox, Users, ArrowRight } from 'lucide-react';
import { fetcher } from '../../api/client';
import { PageHeader } from '../components/ui';
import { Loading } from '../../components/ui/States';
import { TYPE_LABEL, STATUS } from './Messages';

export default function Dashboard() {
  const { data } = useSWR('/admin/dashboard', fetcher);
  if (!data) return <Loading />;
  const c = data.counts;
  const cards = [
    ['Yeni talepler', c.newMessages, Inbox, '/yonetim/mesajlar', true],
    ['Ürünler', c.products, Package, '/yonetim/urunler'],
    ['Kategoriler', c.categories, Tags, '/yonetim/kategoriler'],
    ['Aktif slaytlar', c.slides, Images, '/yonetim/slider'],
    ['Hizmet noktaları', c.sectors, Building2, '/yonetim/hizmet-noktalari'],
    ['Kullanıcılar', c.users, Users, '/yonetim/kullanicilar'],
  ];
  return (
    <>
      <PageHeader title="Genel Bakış" description="Sitenizin özet durumu" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map(([label, n, I, to, hl]) => (
          <Link key={label} to={to} className={`group card flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-warm ${hl && n ? 'border-orange/50' : ''}`}>
            <span className={`grid size-12 place-items-center rounded-xl ${hl && n ? 'bg-orange text-white' : 'bg-orange/10 text-orange'}`}>
              <I className="size-6" />
            </span>
            <div className="flex-1">
              <div className="text-2xl font-bold">{n}</div>
              <div className="text-sm text-muted">{label}</div>
            </div>
            <ArrowRight className="size-5 text-muted transition group-hover:translate-x-1 group-hover:text-orange" />
          </Link>
        ))}
      </div>
      <div className="card mt-8 overflow-hidden">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-bold">Son talepler</h2>
          <Link to="/yonetim/mesajlar" className="text-sm font-semibold text-orange hover:underline">Tümü</Link>
        </div>
        <ul className="divide-y divide-line">
          {data.latest.map((m) => (
            <li key={m._id}>
              <Link to={`/yonetim/mesajlar?id=${m._id}`} className="flex items-center gap-4 px-5 py-3.5 transition hover:bg-bg-alt">
                <span className={`size-2 rounded-full ${m.status === 'new' ? 'bg-orange' : 'bg-sand'}`} />
                <div className="flex-1">
                  <div className="text-sm font-semibold">{m.company || m.name}</div>
                  <div className="text-xs text-muted">{TYPE_LABEL[m.type]} · {new Date(m.createdAt).toLocaleString('tr-TR')}</div>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${STATUS[m.status].cls}`}>{STATUS[m.status].label}</span>
              </Link>
            </li>
          ))}
          {!data.latest.length && <li className="px-5 py-8 text-center text-sm text-muted">Henüz talep yok.</li>}
        </ul>
      </div>
    </>
  );
}
