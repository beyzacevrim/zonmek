import { useEffect, useState } from 'react';
import useSWR, { mutate as globalMutate } from 'swr';
import { useSearchParams } from 'react-router';
import { Mail, Phone, Building2, MapPin, Trash2, Search } from 'lucide-react';
import { api, fetcher, errorMessage } from '../../api/client';
import { PageHeader, Btn, Modal, Confirm, FormRow } from '../components/ui';
import { toast } from '../components/toast';
import { useAuth } from '../../store/auth';
import { Loading } from '../../components/ui/States';

export const TYPE_LABEL = { contact: 'İletişim', quote: 'Kurumsal Teklif', dealer: 'Bayilik' };
export const STATUS = {
  new: { label: 'Yeni', cls: 'bg-orange text-white' },
  read: { label: 'Okundu', cls: 'bg-sand/60 text-anthracite' },
  replied: { label: 'Yanıtlandı', cls: 'bg-green-600 text-white' },
  archived: { label: 'Arşiv', cls: 'bg-line text-muted' },
};

function NoteEditor({ initial, onSave }) {
  const [note, setNote] = useState(initial);
  return (
    <FormRow label="İç not" hint="Yalnızca panel kullanıcıları görür">
      <textarea className="input" rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
      <div className="mt-2 flex justify-end">
        <Btn size="sm" onClick={() => onSave(note)} disabled={note === initial}>Notu kaydet</Btn>
      </div>
    </FormRow>
  );
}

function Detail({ id, onClose, onChanged }) {
  const { user } = useAuth();
  const { data, mutate } = useSWR(id ? `/admin/messages/${id}` : null, fetcher);
  useEffect(() => {
    if (data) onChanged();
  }, [data?._id]); // eslint-disable-line react-hooks/exhaustive-deps

  const patch = async (body) => {
    try {
      const r = await api.patch(`/admin/messages/${id}`, body);
      mutate(r.data, false);
      onChanged();
      toast.success('Güncellendi');
    } catch (e) {
      toast.error(errorMessage(e));
    }
  };

  return (
    <Modal open={!!id} onOpenChange={(o) => !o && onClose()} title={data ? `${TYPE_LABEL[data.type]}: ${data.company || data.name}` : 'Talep'}>
      {!data ? (
        <Loading className="py-10" />
      ) : (
        <div className="space-y-5">
          <div className="grid gap-3 text-sm sm:grid-cols-2">
            <div className="font-semibold">{data.name}</div>
            {data.company && <div className="flex items-center gap-2"><Building2 className="size-4 text-orange" />{data.company}</div>}
            <a href={`mailto:${data.email}`} className="flex items-center gap-2 hover:text-orange"><Mail className="size-4 text-orange" />{data.email}</a>
            {data.phone && <a href={`tel:${data.phone}`} className="flex items-center gap-2 hover:text-orange"><Phone className="size-4 text-orange" />{data.phone}</a>}
            {data.city && <div className="flex items-center gap-2"><MapPin className="size-4 text-orange" />{data.city}</div>}
          </div>
          {(data.sector || data.dailyVolume || data.products?.length > 0 || data.subject) && (
            <dl className="grid gap-2 rounded-xl bg-bg-alt p-4 text-sm">
              {data.subject && <div><dt className="inline font-semibold">Konu: </dt><dd className="inline">{data.subject}</dd></div>}
              {data.sector && <div><dt className="inline font-semibold">Sektör: </dt><dd className="inline">{data.sector}</dd></div>}
              {data.dailyVolume && <div><dt className="inline font-semibold">Günlük ihtiyaç: </dt><dd className="inline">{data.dailyVolume}</dd></div>}
              {data.products?.length > 0 && <div><dt className="inline font-semibold">Ürünler: </dt><dd className="inline">{data.products.join(', ')}</dd></div>}
            </dl>
          )}
          <p className="rounded-xl border-l-4 border-wheat bg-surface p-4 text-sm leading-relaxed whitespace-pre-wrap">{data.message}</p>
          <p className="text-xs text-muted">
            {new Date(data.createdAt).toLocaleString('tr-TR')} · Dil: {data.lang.toUpperCase()} · E-posta bildirimi: {data.mailSent ? 'gönderildi' : 'gönderilmedi'}
          </p>
          <FormRow label="Durum">
            <div className="flex flex-wrap gap-2">
              {Object.entries(STATUS).map(([k, v]) => (
                <button key={k} onClick={() => patch({ status: k })} className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${data.status === k ? v.cls : 'border border-line text-muted hover:border-orange'}`}>
                  {v.label}
                </button>
              ))}
            </div>
          </FormRow>
          <NoteEditor key={`${data._id}-${data.note}`} initial={data.note || ''} onSave={(note) => patch({ note })} />
          <div className="flex justify-between gap-2">
            {user?.role === 'admin' ? (
              <Confirm
                trigger={<Btn variant="ghost" className="hover:!text-red-600"><Trash2 className="size-4" /> Sil</Btn>}
                onConfirm={async () => {
                  try {
                    await api.delete(`/admin/messages/${id}`);
                    toast.success('Silindi');
                    onChanged();
                    onClose();
                  } catch (e) {
                    toast.error(errorMessage(e));
                  }
                }}
              />
            ) : <span />}
            <div className="flex gap-2">
              <a href={`mailto:${data.email}`} className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-semibold hover:border-orange hover:text-orange">
                <Mail className="size-4" /> Yanıtla
              </a>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}

export default function Messages() {
  const [params, setParams] = useSearchParams();
  const [type, setType] = useState('');
  const [status, setStatus] = useState('');
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const qs = new URLSearchParams({ page, limit: 20, ...(type && { type }), ...(status && { status }), ...(q && { q }) });
  const { data, mutate } = useSWR(`/admin/messages?${qs}`, fetcher);
  const openId = params.get('id');
  const pages = data ? Math.max(1, Math.ceil(data.total / data.limit)) : 1;

  return (
    <>
      <PageHeader title="Talepler & Mesajlar" description="Site formlarından gelen iletişim, teklif ve bayilik talepleri." />
      <div className="mb-4 flex flex-wrap gap-3">
        <div className="relative min-w-60 flex-1">
          <Search className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
          <input className="input pl-10" placeholder="İsim, firma, e-posta ara..." value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
        </div>
        <select className="input w-auto" value={type} onChange={(e) => { setType(e.target.value); setPage(1); }}>
          <option value="">Tüm türler</option>
          {Object.entries(TYPE_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select className="input w-auto" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">Tüm durumlar</option>
          {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
      </div>
      {!data ? (
        <Loading />
      ) : (
        <div className="card divide-y divide-line overflow-hidden">
          {data.items.map((m) => (
            <button key={m._id} onClick={() => setParams({ id: m._id })} className="flex w-full items-center gap-4 px-5 py-4 text-left transition hover:bg-bg-alt">
              <span className={`size-2.5 shrink-0 rounded-full ${m.status === 'new' ? 'bg-orange' : 'bg-transparent'}`} />
              <div className="min-w-0 flex-1">
                <div className={`truncate text-sm ${m.status === 'new' ? 'font-bold' : 'font-medium'}`}>
                  {m.company ? `${m.company} — ${m.name}` : m.name}
                </div>
                <div className="truncate text-xs text-muted">{m.message}</div>
              </div>
              <span className="hidden rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold sm:inline">{TYPE_LABEL[m.type]}</span>
              <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${STATUS[m.status].cls}`}>{STATUS[m.status].label}</span>
              <span className="hidden w-32 text-right text-xs text-muted md:block">{new Date(m.createdAt).toLocaleDateString('tr-TR')}</span>
            </button>
          ))}
          {!data.items.length && <div className="px-5 py-12 text-center text-sm text-muted">Kayıt bulunamadı.</div>}
        </div>
      )}
      {pages > 1 && (
        <div className="mt-4 flex items-center justify-center gap-2">
          <Btn size="sm" variant="secondary" disabled={page <= 1} onClick={() => setPage(page - 1)}>Önceki</Btn>
          <span className="text-sm text-muted">{page} / {pages}</span>
          <Btn size="sm" variant="secondary" disabled={page >= pages} onClick={() => setPage(page + 1)}>Sonraki</Btn>
        </div>
      )}
      <Detail
        id={openId}
        onClose={() => setParams({})}
        onChanged={() => {
          mutate();
          globalMutate('/admin/dashboard');
        }}
      />
    </>
  );
}
