import ResourcePage from '../components/ResourcePage';
import { I18nInput, ImageField, IconPicker, FormRow, Switch, ListEditor, emptyI18n } from '../components/ui';
import Icon from '../../components/ui/Icon';

export default function Sectors() {
  return (
    <ResourcePage
      title="Hizmet Noktaları"
      description="Kurumsal firmalar, catering, marketler, okullar, kamu kurumları gibi hizmet verdiğiniz alanlar."
      endpoint="/admin/sectors"
      empty={() => ({ title: emptyI18n(), slug: '', summary: emptyI18n(), description: emptyI18n(), bullets: [], icon: 'Building2', image: null, order: 0, active: true })}
      validate={(v) => (!v.title?.tr ? 'Başlık (TR) zorunlu' : null)}
      renderRow={(s) => (
        <div className="flex items-center gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-orange/10 text-orange">
            <Icon name={s.icon} className="size-6" />
          </span>
          <div className="min-w-0">
            <div className="truncate font-semibold">{s.title?.tr}</div>
            <div className="truncate text-xs text-muted">{s.summary?.tr}</div>
          </div>
        </div>
      )}
      renderForm={({ values, setFieldValue }) => (
        <>
          <I18nInput label="Başlık" required value={values.title} onChange={(v) => setFieldValue('title', v)} />
          <div className="grid gap-4 sm:grid-cols-2">
            <IconPicker value={values.icon} onChange={(v) => setFieldValue('icon', v)} />
            <FormRow label="URL (slug)" hint="Boş bırakılırsa otomatik">
              <input className="input" value={values.slug} onChange={(e) => setFieldValue('slug', e.target.value)} />
            </FormRow>
          </div>
          <ImageField label="Görsel" value={values.image} onChange={(v) => setFieldValue('image', v)} />
          <I18nInput label="Kısa özet" multiline rows={2} value={values.summary} onChange={(v) => setFieldValue('summary', v)} />
          <I18nInput label="Açıklama" multiline rows={4} value={values.description} onChange={(v) => setFieldValue('description', v)} />
          <ListEditor label="Öne çıkan maddeler" items={values.bullets} onChange={(v) => setFieldValue('bullets', v)} newItem={emptyI18n()} max={12} addText="Madde ekle" render={(item, set) => <I18nInput value={item} onChange={set} />} />
          <Switch checked={values.active} onChange={(v) => setFieldValue('active', v)} label="Yayında" />
        </>
      )}
    />
  );
}
