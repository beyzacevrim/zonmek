import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { api, errorMessage } from '../../api/client';
import { PageHeader, Btn, FormRow } from '../components/ui';
import { toast } from '../components/toast';
import { useAuth } from '../../store/auth';

const schema = Yup.object({
  currentPassword: Yup.string().required('Zorunlu'),
  newPassword: Yup.string()
    .min(10, 'En az 10 karakter')
    .matches(/[a-z]/, 'Küçük harf içermeli')
    .matches(/[A-Z]/, 'Büyük harf içermeli')
    .matches(/[0-9]/, 'Rakam içermeli')
    .required('Zorunlu'),
  confirm: Yup.string().oneOf([Yup.ref('newPassword')], 'Şifreler eşleşmiyor').required('Zorunlu'),
});

export default function Account() {
  const { user } = useAuth();
  return (
    <>
      <PageHeader title="Hesabım" description={`${user.name} · ${user.email}`} />
      <div className="card max-w-lg p-6">
        <h2 className="mb-4 font-bold">Şifre değiştir</h2>
        <Formik
          initialValues={{ currentPassword: '', newPassword: '', confirm: '' }}
          validationSchema={schema}
          onSubmit={async (v, { resetForm }) => {
            try {
              await api.post('/auth/password', { currentPassword: v.currentPassword, newPassword: v.newPassword });
              toast.success('Şifre değiştirildi. Diğer cihazlardaki oturumlar kapatıldı.');
              resetForm();
            } catch (e) {
              toast.error(errorMessage(e));
            }
          }}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-4">
              {[
                ['currentPassword', 'Mevcut şifre', 'current-password'],
                ['newPassword', 'Yeni şifre', 'new-password'],
                ['confirm', 'Yeni şifre (tekrar)', 'new-password'],
              ].map(([n, l, ac]) => (
                <FormRow key={n} label={l}>
                  <Field name={n} type="password" className="input" autoComplete={ac} />
                  <ErrorMessage name={n} component="p" className="mt-1 text-xs text-red-600" />
                </FormRow>
              ))}
              <Btn type="submit" loading={isSubmitting}>Şifreyi güncelle</Btn>
            </Form>
          )}
        </Formik>
      </div>
    </>
  );
}
