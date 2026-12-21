import { useRef, useState } from 'react';
import * as AlertDialog from '@radix-ui/react-alert-dialog';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import * as Dialog from '@radix-ui/react-dialog';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, X, Upload, Trash2, Loader2, ArrowUp, ArrowDown, Plus, ImagePlus } from 'lucide-react';
import { api, errorMessage } from '../../api/client';
import { useToast, toast } from './toast';
import { ICONS } from '../../components/ui/Icon';

export function Toaster() {
  const items = useToast((s) => s.items);
  return (
    <div className="fixed right-4 bottom-4 z-[100] flex w-80 flex-col gap-2" aria-live="polite">
      <AnimatePresence>
        {items.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            className={`flex items-start gap-3 rounded-xl border p-4 text-sm shadow-xl ${t.type === 'error' ? 'border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200' : 'border-green-200 bg-green-50 text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-200'}`}
          >
            {t.type === 'error' ? <AlertCircle className="size-5 shrink-0" /> : <CheckCircle2 className="size-5 shrink-0" />}
            <span>{t.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

const btnVariants = {
  primary: 'bg-orange text-white hover:bg-orange-deep',
  secondary: 'border border-line bg-surface text-fg hover:border-orange/50 hover:text-orange',
  danger: 'bg-red-600 text-white hover:bg-red-700',
  ghost: 'text-muted hover:bg-bg-alt hover:text-fg',
};
export function Btn({ variant = 'primary', size = 'md', loading, className = '', children, ...props }) {
  const sz = size === 'sm' ? 'px-3 py-1.5 text-xs' : size === 'icon' ? 'size-8 justify-center' : 'px-4 py-2.5 text-sm';
  return (
    <button className={`inline-flex items-center gap-2 rounded-lg font-semibold transition-all disabled:opacity-50 ${sz} ${btnVariants[variant]} ${className}`} disabled={loading || props.disabled} {...props}>
      {loading && <Loader2 className="size-4 animate-spin" />}
      {children}
    </button>
  );
}

export function PageHeader({ title, description, actions }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      </div>
      {actions && <div className="flex gap-2">{actions}</div>}
    </div>
  );
}

export function Switch({ checked, onChange, label }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm">
      <SwitchPrimitive.Root
        checked={!!checked}
        onCheckedChange={onChange}
        className="relative h-6 w-11 shrink-0 rounded-full bg-sand transition-colors data-[state=checked]:bg-orange dark:bg-line"
      >
        <SwitchPrimitive.Thumb className="block size-5 translate-x-0.5 rounded-full bg-white shadow transition-transform data-[state=checked]:translate-x-[22px]" />
      </SwitchPrimitive.Root>
      {label && <span className="font-medium">{label}</span>}
    </label>
  );
}

export function Confirm({ trigger, title = 'Emin misiniz?', description, confirmText = 'Sil', onConfirm }) {
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <AlertDialog.Root open={open} onOpenChange={setOpen}>
      <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-sm" />
        <AlertDialog.Content className="fixed top-1/2 left-1/2 z-[80] w-[92%] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-surface p-6 shadow-2xl">
          <AlertDialog.Title className="text-lg font-bold">{title}</AlertDialog.Title>
          <AlertDialog.Description className="mt-2 text-sm text-muted">{description || 'Bu işlem geri alınamaz.'}</AlertDialog.Description>
          <div className="mt-6 flex justify-end gap-2">
            <AlertDialog.Cancel asChild>
              <Btn variant="secondary">Vazgeç</Btn>
            </AlertDialog.Cancel>
            <Btn
              variant="danger"
              loading={busy}
              onClick={async () => {
                setBusy(true);
                try {
                  await onConfirm();
                  setOpen(false);
                } finally {
                  setBusy(false);
                }
              }}
            >
              {confirmText}
            </Btn>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}

export function Modal({ open, onOpenChange, title, children, wide }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm" />
        <Dialog.Content
          aria-describedby={undefined}
          className={`fixed top-1/2 left-1/2 z-[70] flex max-h-[92vh] w-[96%] -translate-x-1/2 -translate-y-1/2 flex-col rounded-2xl bg-bg shadow-2xl ${wide ? 'max-w-4xl' : 'max-w-xl'}`}
          onInteractOutside={(e) => e.preventDefault()}
        >
          <div className="flex items-center justify-between border-b border-line px-6 py-4">
            <Dialog.Title className="text-lg font-bold">{title}</Dialog.Title>
            <Dialog.Close className="grid size-8 place-items-center rounded-lg hover:bg-bg-alt" aria-label="Kapat">
              <X className="size-5" />
            </Dialog.Close>
          </div>
          <div className="overflow-y-auto p-6">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** Alan etiketi + yardım metni */
export function FormRow({ label, hint, required, children, className = '' }) {
  return (
    <div className={className}>
      {label && (
        <label className="label">
          {label} {required && <span className="text-orange">*</span>}
        </label>
      )}
      {children}
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

/** Çift dilli (TR / EN) metin alanı */
export function I18nInput({ label, value = {}, onChange, multiline, rows = 3, required, hint, className = '' }) {
  const set = (lang, v) => onChange({ tr: value?.tr || '', en: value?.en || '', [lang]: v });
  const Comp = multiline ? 'textarea' : 'input';
  return (
    <FormRow label={label} hint={hint} required={required} className={className}>
      <div className="grid gap-2 md:grid-cols-2">
        {['tr', 'en'].map((l) => (
          <div key={l} className="relative">
            <span className={`pointer-events-none absolute top-2.5 right-2.5 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${l === 'tr' ? 'bg-orange/15 text-orange' : 'bg-sand/60 text-muted dark:bg-line'}`}>{l}</span>
            <Comp className="input pr-12" rows={multiline ? rows : undefined} value={value?.[l] || ''} onChange={(e) => set(l, e.target.value)} placeholder={l === 'en' ? 'English (optional)' : ''} />
          </div>
        ))}
      </div>
    </FormRow>
  );
}

async function uploadFile(file) {
  const fd = new FormData();
  fd.append('file', file);
  const { data } = await api.post('/admin/uploads', fd);
  return data;
}

/** Tek görsel seçici. value: görsel nesnesi veya null */
export function ImageField({ label, value, onChange, hint, aspect = 'aspect-video' }) {
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);
  const pick = async (file) => {
    if (!file) return;
    setBusy(true);
    try {
      onChange({ ...(await uploadFile(file)), alt: value?.alt || { tr: '', en: '' } });
    } catch (e) {
      toast.error(errorMessage(e, 'Görsel yüklenemedi'));
    } finally {
      setBusy(false);
      if (ref.current) ref.current.value = '';
    }
  };
  return (
    <FormRow label={label} hint={hint || 'JPG, PNG, WEBP · otomatik olarak optimize edilir'}>
      <div className={`group relative overflow-hidden rounded-xl border-2 border-dashed border-line bg-bg-alt ${aspect}`}>
        {value?.url ? (
          <>
            <img src={value.thumbUrl || value.url} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/50 opacity-0 transition group-hover:opacity-100">
              <Btn type="button" size="sm" variant="secondary" onClick={() => ref.current?.click()}>
                <Upload className="size-4" /> Değiştir
              </Btn>
              <Btn type="button" size="sm" variant="danger" onClick={() => onChange(null)}>
                <Trash2 className="size-4" /> Kaldır
              </Btn>
            </div>
          </>
        ) : (
          <button type="button" onClick={() => ref.current?.click()} className="flex h-full w-full flex-col items-center justify-center gap-2 text-sm text-muted transition hover:text-orange">
            <ImagePlus className="size-8" /> Görsel yükle
          </button>
        )}
        {busy && (
          <div className="absolute inset-0 grid place-items-center bg-bg/70">
            <Loader2 className="size-8 animate-spin text-orange" />
          </div>
        )}
      </div>
      <input ref={ref} type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
    </FormRow>
  );
}

/** Çoklu görsel (ürün galerisi). İlk görsel kapak olarak kullanılır. */
export function ImagesField({ label, value = [], onChange, max = 12 }) {
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);
  const add = async (files) => {
    setBusy(true);
    const out = [...value];
    try {
      for (const f of Array.from(files || []).slice(0, max - value.length)) out.push({ ...(await uploadFile(f)), alt: { tr: '', en: '' } });
      onChange(out);
    } catch (e) {
      toast.error(errorMessage(e, 'Görsel yüklenemedi'));
      onChange(out);
    } finally {
      setBusy(false);
      if (ref.current) ref.current.value = '';
    }
  };
  const move = (i, d) => {
    const a = [...value];
    [a[i], a[i + d]] = [a[i + d], a[i]];
    onChange(a);
  };
  return (
    <FormRow label={label} hint="İlk görsel kapak görseli olarak kullanılır. Sıralamak için okları kullanın.">
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {value.map((img, i) => (
          <div key={img.key} className="group relative aspect-square overflow-hidden rounded-xl border border-line">
            <img src={img.thumbUrl || img.url} alt="" className="h-full w-full object-cover" />
            {i === 0 && <span className="absolute top-1.5 left-1.5 rounded bg-orange px-1.5 py-0.5 text-[10px] font-bold text-white">KAPAK</span>}
            <div className="absolute inset-x-0 bottom-0 flex justify-center gap-1 bg-black/60 p-1 opacity-0 transition group-hover:opacity-100">
              {i > 0 && <button type="button" onClick={() => move(i, -1)} className="rounded p-1 text-white hover:bg-white/20" aria-label="Sola"><ArrowUp className="size-3.5 -rotate-90" /></button>}
              {i < value.length - 1 && <button type="button" onClick={() => move(i, 1)} className="rounded p-1 text-white hover:bg-white/20" aria-label="Sağa"><ArrowDown className="size-3.5 -rotate-90" /></button>}
              <button type="button" onClick={() => onChange(value.filter((_, j) => j !== i))} className="rounded p-1 text-white hover:bg-red-500" aria-label="Sil"><Trash2 className="size-3.5" /></button>
            </div>
          </div>
        ))}
        {value.length < max && (
          <button type="button" onClick={() => ref.current?.click()} disabled={busy} className="grid aspect-square place-items-center rounded-xl border-2 border-dashed border-line text-muted transition hover:border-orange hover:text-orange">
            {busy ? <Loader2 className="size-6 animate-spin" /> : <ImagePlus className="size-6" />}
          </button>
        )}
      </div>
      <input ref={ref} type="file" multiple accept="image/jpeg,image/png,image/webp,image/avif" className="hidden" onChange={(e) => add(e.target.files)} />
    </FormRow>
  );
}

export function IconPicker({ label = 'İkon', value, onChange }) {
  const [open, setOpen] = useState(false);
  const Cur = ICONS[value] || ICONS.Sparkles;
  return (
    <FormRow label={label}>
      <div className="relative">
        <button type="button" onClick={() => setOpen((o) => !o)} className="input flex items-center gap-2 text-left">
          <Cur className="size-5 text-orange" /> <span className="text-sm">{value || 'Seçin'}</span>
        </button>
        {open && (
          <div className="absolute z-20 mt-2 grid w-72 grid-cols-6 gap-1 rounded-xl border border-line bg-surface p-2 shadow-xl">
            {Object.entries(ICONS).map(([name, I]) => (
              <button
                type="button"
                key={name}
                title={name}
                onClick={() => {
                  onChange(name);
                  setOpen(false);
                }}
                className={`grid aspect-square place-items-center rounded-lg transition hover:bg-orange/10 hover:text-orange ${value === name ? 'bg-orange text-white' : ''}`}
              >
                <I className="size-5" />
              </button>
            ))}
          </div>
        )}
      </div>
    </FormRow>
  );
}

/** Dizi düzenleyici: ekle / sil / sırala */
export function ListEditor({ label, items = [], onChange, newItem, render, max = 20, addText = 'Ekle' }) {
  const update = (i, v) => onChange(items.map((x, j) => (j === i ? v : x)));
  const move = (i, d) => {
    const a = [...items];
    [a[i], a[i + d]] = [a[i + d], a[i]];
    onChange(a);
  };
  return (
    <FormRow label={label}>
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="relative rounded-xl border border-line bg-surface p-4 pr-12">
            {render(item, (v) => update(i, v), i)}
            <div className="absolute top-3 right-2 flex flex-col gap-1">
              <Btn type="button" size="icon" variant="ghost" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Yukarı"><ArrowUp className="size-4" /></Btn>
              <Btn type="button" size="icon" variant="ghost" disabled={i === items.length - 1} onClick={() => move(i, 1)} aria-label="Aşağı"><ArrowDown className="size-4" /></Btn>
              <Btn type="button" size="icon" variant="ghost" className="hover:!text-red-600" onClick={() => onChange(items.filter((_, j) => j !== i))} aria-label="Sil"><Trash2 className="size-4" /></Btn>
            </div>
          </div>
        ))}
        {items.length < max && (
          <Btn type="button" variant="secondary" size="sm" onClick={() => onChange([...items, structuredClone(newItem)])}>
            <Plus className="size-4" /> {addText}
          </Btn>
        )}
      </div>
    </FormRow>
  );
}

export const emptyI18n = () => ({ tr: '', en: '' });

/** Sunucudan gelen dokümanı form değerine çevirir (populate edilmiş referansları kimliğe indirger) */
export function toPayload(doc) {
  const { _id, __v, createdAt, updatedAt, ...rest } = doc; // eslint-disable-line no-unused-vars
  if (rest.category && typeof rest.category === 'object') rest.category = rest.category._id;
  return rest;
}
