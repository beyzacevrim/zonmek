import useSWR from 'swr';
import * as Tabs from '@radix-ui/react-tabs';
import { Formik, Form } from 'formik';
import { Save } from 'lucide-react';
import { api, fetcher, errorMessage } from '../../api/client';
import { PageHeader, Btn, I18nInput, ImageField, IconPicker, FormRow, ListEditor, emptyI18n } from '../components/ui';
import { toast } from '../components/toast';
import { refreshPublic } from '../components/ResourcePage';
import { Loading } from '../../components/ui/States';

const SECTIONS = ['contact', 'social', 'home', 'about', 'quality', 'values', 'stats', 'milestones', 'legal', 'seo', 'notifyEmail'];

const TABS = [
  ['contact', 'İletişim'],
  ['home', 'Anasayfa'],
  ['about', 'Kurumsal'],
  ['quality', 'Üretim & Kalite'],
  ['values', 'Değerler'],
  ['stats', 'Rakamlar'],
  ['milestones', 'Yol Haritası'],
  ['social', 'Sosyal Medya'],
  ['legal', 'Yasal Metinler'],
  ['seo', 'SEO & Bildirim'],
];

const iconText = () => ({ icon: 'Sparkles', title: emptyI18n(), text: emptyI18n() });

export default function SiteContent() {
  const { data, mutate } = useSWR('/admin/settings', fetcher);
  if (!data) return <Loading />;
  const initial = Object.fromEntries(SECTIONS.map((k) => [k, data[k] ?? (k === 'notifyEmail' ? '' : {})]));

  return (
    <Formik
      initialValues={initial}
      enableReinitialize
      onSubmit={async (values) => {
        try {
          const saved = await api.put('/admin/settings', values);
          mutate(saved.data, false);
          refreshPublic();
          toast.success('İçerikler kaydedildi');
        } catch (e) {
          toast.error(errorMessage(e));
        }
      }}
    >
      {({ values, setFieldValue, isSubmitting, dirty }) => {
        const set = (path) => (v) => setFieldValue(path, v);
        const inp = (path, props = {}) => (
          <input className="input" value={path.split('.').reduce((o, k) => o?.[k], values) || ''} onChange={(e) => setFieldValue(path, e.target.value)} {...props} />
        );
        return (
          <Form>
            <PageHeader
              title="Site İçerikleri"
              description="Sitedeki metinleri, görselleri ve iletişim bilgilerini buradan yönetin."
              actions={
                <Btn type="submit" loading={isSubmitting} disabled={!dirty}>
                  <Save className="size-4" /> Kaydet
                </Btn>
              }
            />
            <Tabs.Root defaultValue="contact">
              <Tabs.List className="mb-6 flex gap-1 overflow-x-auto rounded-xl border border-line bg-surface p-1">
                {TABS.map(([v, l]) => (
                  <Tabs.Trigger key={v} value={v} className="shrink-0 rounded-lg px-3.5 py-2 text-sm font-semibold text-muted transition hover:text-fg data-[state=active]:bg-orange data-[state=active]:text-white">
                    {l}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
              <div className="card space-y-6 p-6">
                <Tabs.Content value="contact" className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <FormRow label="Telefon">{inp('contact.phone')}</FormRow>
                    <FormRow label="Telefon 2">{inp('contact.phone2')}</FormRow>
                    <FormRow label="WhatsApp" hint="Ülke koduyla, örn. 905xxxxxxxxx · Sipariş Ver sayfasındaki WhatsApp butonu bu numarayı kullanır">{inp('contact.whatsapp')}</FormRow>
                  </div>
                  <FormRow label="E-posta">{inp('contact.email', { type: 'email' })}</FormRow>
                  <I18nInput label="Adres" multiline rows={2} value={values.contact.address} onChange={set('contact.address')} />
                  <I18nInput label="Çalışma saatleri" value={values.contact.workingHours} onChange={set('contact.workingHours')} />
                  <FormRow label="Google Harita yerleştirme bağlantısı" hint="Google Haritalar → Paylaş → Harita yerleştir → src=&quot;...&quot; içindeki bağlantı">
                    {inp('contact.mapEmbedUrl')}
                  </FormRow>
                </Tabs.Content>

                <Tabs.Content value="home" className="space-y-5">
                  <h3 className="font-bold text-orange">Tanıtım bölümü</h3>
                  <I18nInput label="Üst başlık" value={values.home.introEyebrow} onChange={set('home.introEyebrow')} />
                  <I18nInput label="Başlık" value={values.home.introTitle} onChange={set('home.introTitle')} />
                  <I18nInput label="Metin" multiline rows={5} value={values.home.introText} onChange={set('home.introText')} />
                  <h3 className="pt-4 font-bold text-orange">Ürünler bölümü</h3>
                  <I18nInput label="Başlık" value={values.home.productsTitle} onChange={set('home.productsTitle')} />
                  <I18nInput label="Metin" multiline value={values.home.productsText} onChange={set('home.productsText')} />
                  <h3 className="pt-4 font-bold text-orange">Kalite bölümü</h3>
                  <I18nInput label="Başlık" value={values.home.qualityTitle} onChange={set('home.qualityTitle')} />
                  <I18nInput label="Metin" multiline rows={4} value={values.home.qualityText} onChange={set('home.qualityText')} />
                  <ImageField label="Görsel" aspect="aspect-[4/3] max-w-sm" value={values.home.qualityImage} onChange={set('home.qualityImage')} />
                  <h3 className="pt-4 font-bold text-orange">Hizmet noktaları bölümü</h3>
                  <I18nInput label="Başlık" value={values.home.sectorsTitle} onChange={set('home.sectorsTitle')} />
                  <I18nInput label="Metin" multiline value={values.home.sectorsText} onChange={set('home.sectorsText')} />
                  <h3 className="pt-4 font-bold text-orange">Teklif çağrısı</h3>
                  <I18nInput label="Başlık" value={values.home.ctaTitle} onChange={set('home.ctaTitle')} />
                  <I18nInput label="Metin" multiline value={values.home.ctaText} onChange={set('home.ctaText')} />
                </Tabs.Content>

                <Tabs.Content value="about" className="space-y-5">
                  <I18nInput label="Başlık" value={values.about.title} onChange={set('about.title')} />
                  <I18nInput label="Giriş metni" multiline value={values.about.lead} onChange={set('about.lead')} />
                  <I18nInput label="Hikâyemiz" multiline rows={8} value={values.about.story} onChange={set('about.story')} hint="Paragraflar için satır boşluğu bırakın" />
                  <I18nInput label="Vizyon" multiline value={values.about.vision} onChange={set('about.vision')} />
                  <I18nInput label="Misyon" multiline value={values.about.mission} onChange={set('about.mission')} />
                  <ImageField label="Görsel" aspect="aspect-[4/5] max-w-xs" value={values.about.image} onChange={set('about.image')} />
                </Tabs.Content>

                <Tabs.Content value="quality" className="space-y-5">
                  <I18nInput label="Başlık" value={values.quality.title} onChange={set('quality.title')} />
                  <I18nInput label="Giriş metni" multiline value={values.quality.lead} onChange={set('quality.lead')} />
                  <ImageField label="Üst görsel" aspect="aspect-video max-w-md" value={values.quality.image} onChange={set('quality.image')} />
                  <ListEditor
                    label="Üretim adımları"
                    items={values.quality.steps}
                    onChange={set('quality.steps')}
                    newItem={iconText()}
                    max={12}
                    addText="Adım ekle"
                    render={(it, s) => (
                      <div className="space-y-3">
                        <IconPicker value={it.icon} onChange={(v) => s({ ...it, icon: v })} />
                        <I18nInput label="Başlık" value={it.title} onChange={(v) => s({ ...it, title: v })} />
                        <I18nInput label="Metin" multiline rows={2} value={it.text} onChange={(v) => s({ ...it, text: v })} />
                      </div>
                    )}
                  />
                  <ListEditor label="Hijyen & güvenlik standartları" items={values.quality.standards} onChange={set('quality.standards')} newItem={emptyI18n()} addText="Madde ekle" render={(it, s) => <I18nInput value={it} onChange={s} />} />
                </Tabs.Content>

                <Tabs.Content value="values">
                  <ListEditor
                    label="Değerlerimiz (anasayfa panelleri)"
                    items={values.values}
                    onChange={set('values')}
                    newItem={{ ...iconText(), image: null }}
                    max={12}
                    addText="Değer ekle"
                    render={(it, s) => (
                      <div className="space-y-3">
                        <ImageField label="Görsel" aspect="aspect-[3/4] max-w-[12rem]" value={it.image} onChange={(v) => s({ ...it, image: v })} />
                        <IconPicker value={it.icon} onChange={(v) => s({ ...it, icon: v })} />
                        <I18nInput label="Başlık" value={it.title} onChange={(v) => s({ ...it, title: v })} />
                        <I18nInput label="Metin" multiline rows={2} value={it.text} onChange={(v) => s({ ...it, text: v })} />
                      </div>
                    )}
                  />
                </Tabs.Content>

                <Tabs.Content value="stats">
                  <ListEditor
                    label="Rakamlarla biz"
                    items={values.stats}
                    onChange={set('stats')}
                    newItem={{ value: 0, prefix: '', suffix: '', label: emptyI18n() }}
                    max={8}
                    addText="Rakam ekle"
                    render={(it, s) => (
                      <div className="space-y-3">
                        <div className="grid grid-cols-3 gap-3">
                          <FormRow label="Ön ek"><input className="input" value={it.prefix || ''} onChange={(e) => s({ ...it, prefix: e.target.value })} placeholder="%" /></FormRow>
                          <FormRow label="Sayı"><input className="input" type="number" min="0" value={it.value} onChange={(e) => s({ ...it, value: Number(e.target.value) })} /></FormRow>
                          <FormRow label="Son ek"><input className="input" value={it.suffix || ''} onChange={(e) => s({ ...it, suffix: e.target.value })} placeholder="+" /></FormRow>
                        </div>
                        <I18nInput label="Etiket" value={it.label} onChange={(v) => s({ ...it, label: v })} />
                      </div>
                    )}
                  />
                </Tabs.Content>

                <Tabs.Content value="milestones">
                  <ListEditor
                    label="Büyüme yol haritası"
                    items={values.milestones}
                    onChange={set('milestones')}
                    newItem={{ phase: emptyI18n(), title: emptyI18n(), text: emptyI18n(), status: 'next' }}
                    max={10}
                    addText="Aşama ekle"
                    render={(it, s) => (
                      <div className="space-y-3">
                        <div className="grid gap-3 sm:grid-cols-[1fr_180px]">
                          <I18nInput label="Aşama" value={it.phase} onChange={(v) => s({ ...it, phase: v })} />
                          <FormRow label="Durum">
                            <select className="input" value={it.status} onChange={(e) => s({ ...it, status: e.target.value })}>
                              <option value="done">Tamamlandı</option>
                              <option value="active">Devam ediyor</option>
                              <option value="next">Hedef</option>
                            </select>
                          </FormRow>
                        </div>
                        <I18nInput label="Başlık" value={it.title} onChange={(v) => s({ ...it, title: v })} />
                        <I18nInput label="Metin" multiline rows={2} value={it.text} onChange={(v) => s({ ...it, text: v })} />
                      </div>
                    )}
                  />
                </Tabs.Content>

                <Tabs.Content value="social" className="grid gap-4 sm:grid-cols-2">
                  {['instagram', 'facebook', 'linkedin', 'x', 'youtube'].map((k) => (
                    <FormRow key={k} label={k === 'x' ? 'X (Twitter)' : k[0].toUpperCase() + k.slice(1)} hint="https:// ile başlayan tam adres">
                      {inp(`social.${k}`, { placeholder: 'https://' })}
                    </FormRow>
                  ))}
                </Tabs.Content>

                <Tabs.Content value="legal" className="space-y-5">
                  <I18nInput label="KVKK Aydınlatma Metni" multiline rows={14} value={values.legal.kvkk} onChange={set('legal.kvkk')} />
                  <I18nInput label="Çerez Politikası" multiline rows={8} value={values.legal.cookies} onChange={set('legal.cookies')} />
                </Tabs.Content>

                <Tabs.Content value="seo" className="space-y-5">
                  <I18nInput label="Site başlığı (tarayıcı sekmesi / Google)" value={values.seo.title} onChange={set('seo.title')} />
                  <I18nInput label="Site açıklaması (Google)" multiline rows={2} value={values.seo.description} onChange={set('seo.description')} />
                  <FormRow label="Form bildirim e-postası" hint="Teklif ve iletişim formları bu adrese iletilir. Boşsa sunucu ayarındaki MAIL_TO kullanılır.">
                    <input className="input" type="email" value={values.notifyEmail || ''} onChange={(e) => setFieldValue('notifyEmail', e.target.value)} />
                  </FormRow>
                </Tabs.Content>
              </div>
            </Tabs.Root>
          </Form>
        );
      }}
    </Formik>
  );
}
