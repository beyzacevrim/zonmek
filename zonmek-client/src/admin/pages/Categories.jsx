import ResourcePage from '../components/ResourcePage';
import { I18nInput, FormRow, Switch, emptyI18n } from '../components/ui';

export default function Categories() {
  return (
    <ResourcePage
      title="Kategoriler"
      description="Ürün kategorileri. Ürün sayfasında filtre olarak görünür."
      endpoint="/admin/categories"
      wide={false}
      empty={() => ({ name: emptyI18n(), slug: '', description: emptyI18n(), order: 0, active: true })}
      validate={(v) => (!v.name?.tr ? 'Kategori adı (TR) zorunlu' : null)}
      renderRow={(c) => (
        <div>
          <div className="font-semibold">{c.name?.tr}</div>
          <div className="text-xs text-muted">/{c.slug}</div>
        </div>
      )}
      renderForm={({ values, setFieldValue }) => (
        <>
          <I18nInput label="Kategori adı" required value={values.name} onChange={(v) => setFieldValue('name', v)} />
          <I18nInput label="Açıklama" multiline rows={2} value={values.description} onChange={(v) => setFieldValue('description', v)} />
          <FormRow label="URL (slug)" hint="Boş bırakılırsa otomatik oluşturulur">
            <input className="input" value={values.slug} onChange={(e) => setFieldValue('slug', e.target.value)} />
          </FormRow>
          <Switch checked={values.active} onChange={(v) => setFieldValue('active', v)} label="Yayında" />
        </>
      )}
    />
  );
}
