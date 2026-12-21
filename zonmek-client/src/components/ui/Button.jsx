import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';

const variants = {
  primary: 'bg-orange text-white hover:bg-orange-deep shadow-[0_10px_30px_-10px_rgba(245,124,0,0.7)] hover:shadow-[0_14px_36px_-10px_rgba(245,124,0,0.85)]',
  wheat: 'bg-wheat text-anthracite hover:brightness-105',
  dark: 'bg-anthracite text-white hover:bg-black dark:bg-cream dark:text-anthracite dark:hover:bg-white',
  outline: 'border-2 border-current text-fg hover:bg-fg hover:text-bg',
  ghostLight: 'border border-white/40 text-white backdrop-blur-sm bg-white/10 hover:bg-white hover:text-anthracite',
};

/** Tek tip buton: `to` verilirse Link, `href` verilirse <a>, aksi halde <button>. */
export default function Button({ to, href, variant = 'primary', arrow = false, className = '', children, ...props }) {
  const cls = `btn-shine group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:pointer-events-none ${variants[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />}
    </>
  );
  if (to) return <Link to={to} className={cls} {...props}>{inner}</Link>;
  if (href) return <a href={href} className={cls} {...props}>{inner}</a>;
  return <button className={cls} {...props}>{inner}</button>;
}
