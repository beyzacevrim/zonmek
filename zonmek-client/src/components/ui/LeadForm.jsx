import { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Link } from 'react-router';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Send, AlertCircle } from 'lucide-react';
import { api, errorMessage } from '../../api/client';
import { useT } from '../../i18n';
import { useProducts } from '../../api/hooks';
import Button from './Button';

const PHONE = /^[0-9+()\-\s]{7,30}$/;

function FieldBox({ name, label, as = 'input', type = 'text', required, className = '', ...props }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="label">
        {label} {required && <span className="text-orange">*</span>}
      </label>
      <Field id={name} name={name} as={as} type={type} className="input" aria-required={required || undefined} {...props} />
      <ErrorMessage name={name} component="p" className="mt-1 text-xs font-medium text-red-600 dark:text-red-400" />
    </div>
  );
}

/**
 * İletişim / kurumsal teklif / bayilik formu.
 * @param {{ mode: 'contact' | 'quote', defaultProduct?: string }} props
 */
export default function LeadForm({ mode = 'contact', defaultProduct }) {
  const { t, tx, lang } = useT();
  const { data: productData } = useProducts();
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const isQuote = mode === 'quote';

  const sectors = lang === 'en'
    ? ['Corporation / Factory', 'Catering', 'Market / Retail', 'School / Dormitory', 'Public Institution', 'Hotel / Restaurant / Café', 'Other']
    : ['Kurumsal Firma / Fabrika', 'Catering', 'Market / Zincir Mağaza', 'Okul / Yurt', 'Kamu Kurumu', 'Otel / Restoran / Kafe', 'Diğer'];

  const schema = Yup.object({
    type: Yup.string().oneOf(['contact', 'quote', 'dealer']),
    name: Yup.string().trim().min(2, t('form.required')).max(100).required(t('form.required')),
    company: isQuote ? Yup.string().trim().min(2, t('form.required')).max(150).required(t('form.required')) : Yup.string().max(150),
    email: Yup.string().trim().email(t('form.invalidEmail')).max(254).required(t('form.required')),
    phone: isQuote
      ? Yup.string().matches(PHONE, t('form.invalidPhone')).required(t('form.required'))
      : Yup.string().matches(PHONE, { message: t('form.invalidPhone'), excludeEmptyString: true }),
    message: Yup.string().trim().min(10, t('form.minMessage')).max(3000).required(t('form.required')),
    kvkk: Yup.boolean().oneOf([true], t('form.kvkkRequired')),
  });

  const initial = {
    type: isQuote ? 'quote' : 'contact',
    name: '', company: '', email: '', phone: '', city: '', sector: '', dailyVolume: '',
    products: defaultProduct ? [defaultProduct] : [], subject: '', message: '', kvkk: false, website: '',
  };

  return (
    <AnimatePresence mode="wait">
      {done ? (
        <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center py-16 text-center" role="status">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.1 }} className="grid size-20 place-items-center rounded-full bg-green-500/10 text-green-600">
            <CheckCircle2 className="size-10" />
          </motion.div>
          <p className="mt-6 max-w-md text-lg font-semibold">{t('form.success')}</p>
          <p className="mt-3 font-script text-3xl text-orange">Mayasında Emek Var.</p>
        </motion.div>
      ) : (
        <Formik
          key="form"
          initialValues={initial}
          validationSchema={schema}
          onSubmit={async (values, { setSubmitting }) => {
            setError('');
            try {
              await api.post('/messages', { ...values, lang });
              setDone(true);
            } catch (e) {
              setError(errorMessage(e));
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting, values, setFieldValue }) => (
            <Form noValidate className="grid gap-5 sm:grid-cols-2">
              {isQuote && (
                <div className="sm:col-span-2">
                  <div className="inline-flex rounded-full bg-bg-alt p-1" role="radiogroup">
                    {[['quote', t('form.typeQuote')], ['dealer', t('form.typeDealer')]].map(([v, l]) => (
                      <button
                        type="button"
                        key={v}
                        role="radio"
                        aria-checked={values.type === v}
                        onClick={() => setFieldValue('type', v)}
                        className={`rounded-full px-4 py-2 text-sm font-semibold transition ${values.type === v ? 'bg-orange text-white shadow' : 'text-muted hover:text-fg'}`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <FieldBox name="name" label={t('form.name')} required autoComplete="name" />
              <FieldBox name="company" label={t('form.company')} required={isQuote} autoComplete="organization" />
              <FieldBox name="email" type="email" label={t('form.email')} required autoComplete="email" />
              <FieldBox name="phone" type="tel" label={t('form.phone')} required={isQuote} autoComplete="tel" />
              {isQuote ? (
                <>
                  <FieldBox name="city" label={t('form.city')} autoComplete="address-level2" />
                  <div>
                    <label htmlFor="sector" className="label">{t('form.sector')}</label>
                    <Field as="select" id="sector" name="sector" className="input">
                      <option value="">{t('form.selectSector')}</option>
                      {sectors.map((s) => <option key={s} value={s}>{s}</option>)}
                    </Field>
                  </div>
                  <FieldBox name="dailyVolume" label={t('form.dailyVolume')} placeholder={t('form.dailyVolumeHint')} className="sm:col-span-2" />
                  <fieldset className="sm:col-span-2">
                    <legend className="label">{t('form.products')}</legend>
                    <div className="mt-1 flex flex-wrap gap-2">
                      {(productData?.items || []).map((p) => {
                        const name = tx(p.name);
                        const on = values.products.includes(name);
                        return (
                          <button
                            type="button"
                            key={p._id}
                            aria-pressed={on}
                            onClick={() => setFieldValue('products', on ? values.products.filter((x) => x !== name) : [...values.products, name])}
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 ${on ? 'border-orange bg-orange text-white' : 'border-line bg-surface text-fg/80 hover:border-orange/60'}`}
                          >
                            {name}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                </>
              ) : (
                <FieldBox name="subject" label={t('form.subject')} className="sm:col-span-2" />
              )}
              <FieldBox name="message" as="textarea" rows={5} label={t('form.message')} required className="sm:col-span-2" />
              {/* Bot tuzağı */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="website">Website</label>
                <Field id="website" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="sm:col-span-2">
                <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
                  <Field type="checkbox" name="kvkk" className="mt-0.5 size-4 shrink-0 accent-orange" />
                  <span>
                    {t('form.kvkkPre')}
                    <Link to="/kvkk" target="_blank" className="font-semibold text-orange underline-offset-2 hover:underline">{t('form.kvkkLink')}</Link>
                    {t('form.kvkkPost')}
                  </span>
                </label>
                <ErrorMessage name="kvkk" component="p" className="mt-1 text-xs font-medium text-red-600 dark:text-red-400" />
              </div>
              {error && (
                <div className="flex items-start gap-2 rounded-xl bg-red-500/10 p-3 text-sm text-red-700 sm:col-span-2 dark:text-red-300" role="alert">
                  <AlertCircle className="mt-0.5 size-4 shrink-0" /> {error}
                </div>
              )}
              <div className="sm:col-span-2">
                <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
                  <Send className="size-4" /> {isSubmitting ? t('form.sending') : t('form.send')}
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      )}
    </AnimatePresence>
  );
}
