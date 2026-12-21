import { useState } from 'react';
import useSWR from 'swr';
import { Formik, Form } from 'formik';
import { Plus, Pencil, Trash2, ArrowUp, ArrowDown, Search } from 'lucide-react';
import { api, fetcher, errorMessage } from '../../api/client';
import { mutate as globalMutate } from 'swr';
import { PageHeader, Btn, Modal, Confirm, Switch, toPayload } from './ui';
import { toast } from './toast';
import { Loading } from '../../components/ui/States';

/** Public tarafın önbelleğini tazele */
export const refreshPublic = () => globalMutate((key) => typeof key === 'string' && !key.startsWith('/admin'), undefined, { revalidate: true });

/**
 * Genel CRUD sayfası.
 * @param {object} p
 * @param {string} p.title
 * @param {string} p.endpoint örn. '/admin/products'
 * @param {() => object} p.empty yeni kayıt başlangıç değeri
 * @param {(item:any)=>React.ReactNode} p.renderRow liste satırı içeriği
 * @param {(formik:any)=>React.ReactNode} p.renderForm form alanları
 * @param {(values:any)=>string|null} [p.validate] basit istemci doğrulaması
 */
export default function ResourcePage({ title, description, endpoint, empty, renderRow, renderForm, validate, wide = true, searchable }) {
  const [q, setQ] = useState('');
  const key = `${endpoint}?limit=100${q ? `&q=${encodeURIComponent(q)}` : ''}`;
  const { data, mutate } = useSWR(key, fetcher);
  const [editing, setEditing] = useState(null); // null | 'new' | item

  const items = data?.items || [];
  const reload = () => {
    mutate();
    refreshPublic();
  };

  const save = async (values) => {
    const msg = validate?.(values);
    if (msg) return toast.error(msg);
    try {
      if (editing === 'new') await api.post(endpoint, values);
      else await api.put(`${endpoint}/${editing._id}`, values);
      toast.success('Kaydedildi');
      setEditing(null);
      reload();
    } catch (e) {
      toast.error(errorMessage(e));
    }
  };

  const quickToggle = async (item, field) => {
    try {
      await api.put(`${endpoint}/${item._id}`, { ...toPayload(item), [field]: !item[field] });
      reload();
    } catch (e) {
      toast.error(errorMessage(e));
    }
  };

  const move = async (i, d) => {
    const ids = items.map((x) => x._id);
    [ids[i], ids[i + d]] = [ids[i + d], ids[i]];
    try {
      await api.put(`${endpoint}/reorder`, { ids });
      reload();
    } catch (e) {
      toast.error(errorMessage(e));
    }
  };

  return (
    <>
      <PageHeader
        title={title}
        description={description}
        actions={
          <Btn onClick={() => setEditing('new')}>
            <Plus className="size-4" /> Yeni ekle
          </Btn>
        }
      />
      {searchable && (
        <div className="relative mb-4 max-w-sm">
          <Search className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
          <input className="input pl-10" placeholder="Ara..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      )}
      {!data ? (
        <Loading />
      ) : (
        <div className="card divide-y divide-line overflow-hidden">
          {items.map((item, i) => (
            <div key={item._id} className="flex flex-wrap items-center gap-4 px-4 py-3 transition hover:bg-bg-alt sm:flex-nowrap">
              <div className="flex flex-col">
                <button className="rounded p-0.5 text-muted hover:text-orange disabled:opacity-20" disabled={i === 0 || !!q} onClick={() => move(i, -1)} aria-label="Yukarı taşı">
                  <ArrowUp className="size-4" />
                </button>
                <button className="rounded p-0.5 text-muted hover:text-orange disabled:opacity-20" disabled={i === items.length - 1 || !!q} onClick={() => move(i, 1)} aria-label="Aşağı taşı">
                  <ArrowDown className="size-4" />
                </button>
              </div>
              <div className="min-w-0 flex-1">{renderRow(item, { quickToggle })}</div>
              <Switch checked={item.active} onChange={() => quickToggle(item, 'active')} label={item.active ? 'Yayında' : 'Gizli'} />
              <div className="flex gap-1">
                <Btn size="icon" variant="ghost" onClick={() => setEditing(item)} aria-label="Düzenle">
                  <Pencil className="size-4" />
                </Btn>
                <Confirm
                  trigger={
                    <Btn size="icon" variant="ghost" className="hover:!text-red-600" aria-label="Sil">
                      <Trash2 className="size-4" />
                    </Btn>
                  }
                  onConfirm={async () => {
                    try {
                      await api.delete(`${endpoint}/${item._id}`);
                      toast.success('Silindi');
                      reload();
                    } catch (e) {
                      toast.error(errorMessage(e));
                    }
                  }}
                />
              </div>
            </div>
          ))}
          {!items.length && <div className="px-5 py-12 text-center text-sm text-muted">Kayıt bulunamadı.</div>}
        </div>
      )}

      <Modal open={!!editing} onOpenChange={(o) => !o && setEditing(null)} title={editing === 'new' ? `${title}: Yeni` : `${title}: Düzenle`} wide={wide}>
        {editing && (
          <Formik initialValues={editing === 'new' ? empty() : { ...empty(), ...toPayload(editing) }} onSubmit={save}>
            {(f) => (
              <Form className="space-y-5">
                {renderForm(f)}
                <div className="sticky -bottom-6 -mx-6 flex justify-end gap-2 border-t border-line bg-bg px-6 py-4">
                  <Btn type="button" variant="secondary" onClick={() => setEditing(null)}>
                    Vazgeç
                  </Btn>
                  <Btn type="submit" loading={f.isSubmitting}>
                    Kaydet
                  </Btn>
                </div>
              </Form>
            )}
          </Formik>
        )}
      </Modal>
    </>
  );
}
