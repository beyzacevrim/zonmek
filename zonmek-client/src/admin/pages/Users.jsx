import { useState } from 'react';
import useSWR from 'swr';
import { Formik, Form, Field } from 'formik';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { api, fetcher, errorMessage } from '../../api/client';
import { PageHeader, Btn, Modal, Confirm, FormRow, Switch } from '../components/ui';
import { toast } from '../components/toast';
import { useAuth } from '../../store/auth';
import { Loading } from '../../components/ui/States';

export default function Users() {
  const { user: me } = useAuth();
  const { data, mutate } = useSWR('/admin/users', fetcher);
  const [editing, setEditing] = useState(null);

  return (
    <>
      <PageHeader
        title="Kullanıcılar"
        description="Yönetici: tüm yetkiler. Editör: içerik düzenleme (kullanıcı yönetimi ve talep silme hariç)."
        actions={<Btn onClick={() => setEditing('new')}><Plus className="size-4" /> Yeni kullanıcı</Btn>}
      />
      {!data ? (
        <Loading />
      ) : (
        <div className="card divide-y divide-line">
          {data.items.map((u) => (
            <div key={u.id} className="flex items-center gap-4 px-5 py-4">
              <div className="grid size-10 place-items-center rounded-full bg-orange/10 font-bold text-orange">{u.name[0]?.toUpperCase()}</div>
              <div className="flex-1">
                <div className="font-semibold">{u.name} {u.id === me.id && <span className="text-xs text-muted">(siz)</span>}</div>
                <div className="text-xs text-muted">{u.email} · {u.role === 'admin' ? 'Yönetici' : 'Editör'} {!u.active && '· Pasif'}</div>
              </div>
              <Btn size="icon" variant="ghost" onClick={() => setEditing(u)} aria-label="Düzenle"><Pencil className="size-4" /></Btn>
              {u.id !== me.id && (
                <Confirm
                  trigger={<Btn size="icon" variant="ghost" className="hover:!text-red-600" aria-label="Sil"><Trash2 className="size-4" /></Btn>}
                  onConfirm={async () => {
                    try {
                      await api.delete(`/admin/users/${u.id}`);
                      toast.success('Kullanıcı silindi');
                      mutate();
                    } catch (e) {
                      toast.error(errorMessage(e));
                    }
                  }}
                />
              )}
            </div>
          ))}
        </div>
      )}
      <Modal open={!!editing} onOpenChange={(o) => !o && setEditing(null)} title={editing === 'new' ? 'Yeni kullanıcı' : 'Kullanıcıyı düzenle'}>
        {editing && (
          <Formik
            initialValues={editing === 'new' ? { name: '', email: '', password: '', role: 'editor', active: true } : { name: editing.name, role: editing.role, active: editing.active, password: '' }}
            onSubmit={async (v) => {
              try {
                const body = { ...v };
                if (!body.password) delete body.password;
                if (editing === 'new') await api.post('/admin/users', body);
                else await api.put(`/admin/users/${editing.id}`, body);
                toast.success('Kaydedildi');
                setEditing(null);
                mutate();
              } catch (e) {
                toast.error(errorMessage(e));
              }
            }}
          >
            {({ values, setFieldValue, isSubmitting }) => (
              <Form className="space-y-4">
                <FormRow label="Ad Soyad" required><Field name="name" className="input" /></FormRow>
                {editing === 'new' && <FormRow label="E-posta" required><Field name="email" type="email" className="input" autoComplete="off" /></FormRow>}
                <FormRow label={editing === 'new' ? 'Şifre' : 'Yeni şifre (değiştirmek için)'} required={editing === 'new'} hint="En az 10 karakter; büyük harf, küçük harf ve rakam içermeli">
                  <Field name="password" type="password" className="input" autoComplete="new-password" />
                </FormRow>
                <FormRow label="Rol">
                  <Field as="select" name="role" className="input"><option value="editor">Editör</option><option value="admin">Yönetici</option></Field>
                </FormRow>
                {editing !== 'new' && <Switch checked={values.active} onChange={(v) => setFieldValue('active', v)} label="Hesap aktif" />}
                <div className="flex justify-end gap-2 pt-2">
                  <Btn type="button" variant="secondary" onClick={() => setEditing(null)}>Vazgeç</Btn>
                  <Btn type="submit" loading={isSubmitting}>Kaydet</Btn>
                </div>
              </Form>
            )}
          </Formik>
        )}
      </Modal>
    </>
  );
}
