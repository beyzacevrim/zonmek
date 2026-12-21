import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { motion } from 'framer-motion';
import { Lock, Mail, AlertCircle, Loader2 } from 'lucide-react';
import { useAuth } from '../../store/auth';
import { errorMessage } from '../../api/client';

const schema = Yup.object({
  email: Yup.string().email('Geçerli bir e-posta girin').required('E-posta zorunlu'),
  password: Yup.string().required('Şifre zorunlu'),
});

export default function Login() {
  const { user, checked, check, login } = useAuth();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Giriş | ZONMEK Yönetim';
    if (!checked) check();
  }, [checked, check]);
  useEffect(() => {
    if (user) navigate(state?.from || '/yonetim', { replace: true });
  }, [user, navigate, state]);

  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden bg-anthracite p-5">
      <img src="/brand/amblem.webp" alt="" aria-hidden="true" className="animate-spin-slow pointer-events-none absolute -right-40 -bottom-40 w-[640px] opacity-[0.06]" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative w-full max-w-md rounded-3xl bg-bg p-8 shadow-2xl sm:p-10">
        <img src="/brand/logo.webp" alt="ZONMEK A.Ş." className="mx-auto h-10 dark:hidden" />
        <img src="/brand/logo-light.webp" alt="ZONMEK A.Ş." className="mx-auto hidden h-10 dark:block" />
        <h1 className="mt-6 text-center text-xl font-bold">Yönetim Paneli</h1>
        <p className="mt-1 text-center text-sm text-muted">Devam etmek için giriş yapın</p>
        <Formik
          initialValues={{ email: '', password: '' }}
          validationSchema={schema}
          onSubmit={async (v, { setSubmitting }) => {
            setError('');
            try {
              await login(v.email, v.password);
            } catch (e) {
              setError(errorMessage(e, 'Giriş başarısız'));
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting, errors, touched }) => (
            <Form className="mt-8 space-y-4" noValidate>
              <div>
                <label htmlFor="email" className="label">E-posta</label>
                <div className="relative">
                  <Mail className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
                  <Field id="email" name="email" type="email" autoComplete="username" className="input pl-10" />
                </div>
                {touched.email && errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="password" className="label">Şifre</label>
                <div className="relative">
                  <Lock className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
                  <Field id="password" name="password" type="password" autoComplete="current-password" className="input pl-10" />
                </div>
                {touched.password && errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
              </div>
              {error && (
                <div className="flex items-start gap-2 rounded-xl bg-red-500/10 p-3 text-sm text-red-700 dark:text-red-300" role="alert">
                  <AlertCircle className="mt-0.5 size-4 shrink-0" /> {error}
                </div>
              )}
              <button type="submit" disabled={isSubmitting} className="btn-shine flex w-full items-center justify-center gap-2 rounded-xl bg-orange py-3 font-semibold text-white transition hover:bg-orange-deep disabled:opacity-60">
                {isSubmitting && <Loader2 className="size-4 animate-spin" />} Giriş Yap
              </button>
            </Form>
          )}
        </Formik>
      </motion.div>
    </div>
  );
}
