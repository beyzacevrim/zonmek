import ResourcePage from '../components/ResourcePage';
import { I18nInput, ImageField, FormRow, Switch, emptyI18n } from '../components/ui';

export default function Slides() {
  return (
    <ResourcePage
      title="Anasayfa Slider"
      description="Anasayfanın en üstünde otomatik kayan görseller ve sloganlar. Önerilen görsel boyutu: 1920×1080 ve üzeri."
      endpoint="/admin/slides"
      empty={() => ({ image: null, eyebrow: emptyI18n(), title: emptyI18n(), subtitle: emptyI18n(), buttonText: emptyI18n(), buttonLink: '', order: 0, active: true })}
      validate={(v) => (!v.image ? 'Görsel yükleyin' : !v.title?.tr ? 'Başlık (TR) zorunlu' : null)}
      renderRow={(s) => (
        <div className="flex items-center gap-4">
          <img src={s.image?.thumbUrl} alt="" className="h-14 w-24 shrink-0 rounded-lg object-cover" />
          <div className="min-w-0">
            <div className="truncate font-semibold">{s.title?.tr}</div>
            <div className="truncate text-xs text-muted">{s.subtitle?.tr}</div>
          </div>
        </div>
      )}
      renderForm={({ values, setFieldValue }) => (
        <>
          <ImageField label="Arka plan görseli" value={values.image} onChange={(v) => setFieldValue('image', v)} />
          <I18nInput label="Üst başlık (küçük)" value={values.eyebrow} onChange={(v) => setFieldValue('eyebrow', v)} />
          <I18nInput label="Slogan / Başlık" required value={values.title} onChange={(v) => setFieldValue('title', v)} />
          <I18nInput label="Alt metin" multiline rows={2} value={values.subtitle} onChange={(v) => setFieldValue('subtitle', v)} />
          <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
            <I18nInput label="Buton yazısı" value={values.buttonText} onChange={(v) => setFieldValue('buttonText', v)} />
            <FormRow label="Buton bağlantısı" hint="örn. /urunler veya https://...">
              <input className="input" value={values.buttonLink} onChange={(e) => setFieldValue('buttonLink', e.target.value)} />
            </FormRow>
          </div>
          <Switch checked={values.active} onChange={(v) => setFieldValue('active', v)} label="Yayında" />
        </>
      )}
    />
  );
}
