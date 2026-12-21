import useSWR from 'swr';
import { Star } from 'lucide-react';
import { fetcher } from '../../api/client';
import ResourcePage from '../components/ResourcePage';
import { I18nInput, ImagesField, FormRow, Switch, ListEditor, emptyI18n } from '../components/ui';

const empty = () => ({
  name: emptyI18n(), slug: '', category: '', shortDescription: emptyI18n(), description: emptyI18n(), images: [],
  weight: '', ingredients: emptyI18n(), allergens: emptyI18n(), shelfLife: emptyI18n(), packaging: emptyI18n(),
  tags: [], featured: false, active: true, order: 0,
});

export default function Products() {
  const { data: cats } = useSWR('/admin/categories?limit=100', fetcher);
  const categories = cats?.items || [];
  return (
    <ResourcePage
      title="Ürünler"
      description="Ürün ekleyin, düzenleyin ve sıralayın. İngilizce alanlar boş bırakılırsa Türkçe gösterilir."
      endpoint="/admin/products"
      searchable
      empty={empty}
      validate={(v) => (!v.name?.tr ? 'Ürün adı (TR) zorunlu' : !v.category ? 'Kategori seçin' : null)}
      renderRow={(p, { quickToggle }) => (
        <div className="flex items-center gap-4">
          <img src={p.images?.[0]?.thumbUrl || '/brand/amblem.webp'} alt="" className="size-14 shrink-0 rounded-lg object-cover" />
          <div className="min-w-0">
            <div className="truncate font-semibold">{p.name?.tr}</div>
            <div className="text-xs text-muted">
              {p.category?.name?.tr || '—'} {p.weight && `· ${p.weight}`}
            </div>
          </div>
          <button
            onClick={() => quickToggle(p, 'featured')}
            title="Anasayfada öne çıkar"
            className={`ml-auto rounded-lg p-2 transition ${p.featured ? 'text-wheat' : 'text-sand hover:text-wheat'}`}
          >
            <Star className="size-5" fill={p.featured ? 'currentColor' : 'none'} />
          </button>
        </div>
      )}
      renderForm={({ values, setFieldValue }) => (
        <>
          <I18nInput label="Ürün adı" required value={values.name} onChange={(v) => setFieldValue('name', v)} />
          <div className="grid gap-4 sm:grid-cols-3">
            <FormRow label="Kategori" required>
              <select className="input" value={values.category} onChange={(e) => setFieldValue('category', e.target.value)}>
                <option value="">Seçin</option>
                {categories.map((c) => <option key={c._id} value={c._id}>{c.name.tr}</option>)}
              </select>
            </FormRow>
            <FormRow label="Gramaj">
              <input className="input" value={values.weight} onChange={(e) => setFieldValue('weight', e.target.value)} placeholder="örn. 250 g" />
            </FormRow>
            <FormRow label="URL (slug)" hint="Boş bırakılırsa otomatik">
              <input className="input" value={values.slug} onChange={(e) => setFieldValue('slug', e.target.value)} />
            </FormRow>
          </div>
          <ImagesField label="Görseller" value={values.images} onChange={(v) => setFieldValue('images', v)} />
          <I18nInput label="Kısa açıklama" multiline rows={2} value={values.shortDescription} onChange={(v) => setFieldValue('shortDescription', v)} hint="Ürün kartlarında görünür" />
          <I18nInput label="Detaylı açıklama" multiline rows={5} value={values.description} onChange={(v) => setFieldValue('description', v)} hint="Paragraf için satır boşluğu bırakın" />
          <I18nInput label="İçindekiler" multiline rows={2} value={values.ingredients} onChange={(v) => setFieldValue('ingredients', v)} />
          <I18nInput label="Alerjen bilgisi" multiline rows={2} value={values.allergens} onChange={(v) => setFieldValue('allergens', v)} />
          <div className="grid gap-4 lg:grid-cols-2">
            <I18nInput label="Raf ömrü" value={values.shelfLife} onChange={(v) => setFieldValue('shelfLife', v)} />
            <I18nInput label="Ambalaj" value={values.packaging} onChange={(v) => setFieldValue('packaging', v)} />
          </div>
          <ListEditor
            label="Etiketler"
            items={values.tags}
            onChange={(v) => setFieldValue('tags', v)}
            newItem={emptyI18n()}
            max={10}
            addText="Etiket ekle"
            render={(item, set) => <I18nInput value={item} onChange={set} />}
          />
          <div className="flex flex-wrap gap-6">
            <Switch checked={values.featured} onChange={(v) => setFieldValue('featured', v)} label="Anasayfada öne çıkar" />
            <Switch checked={values.active} onChange={(v) => setFieldValue('active', v)} label="Yayında" />
          </div>
        </>
      )}
    />
  );
}
