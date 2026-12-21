import Reveal from './Reveal';

export default function SectionHeading({ eyebrow, title, text, align = 'left', light = false, className = '' }) {
  const center = align === 'center';
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && <span className={`eyebrow ${center ? 'justify-center' : ''}`}>{eyebrow}</span>}
      {title && (
        <h2 className={`mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem] ${light ? 'text-white' : 'text-fg'}`}>{title}</h2>
      )}
      {text && <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? 'text-white/75' : 'text-muted'}`}>{text}</p>}
    </Reveal>
  );
}
