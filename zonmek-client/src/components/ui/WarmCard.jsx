/** Fare konumuna göre sıcak ışık yayan kart sarmalayıcı */
export default function WarmCard({ as: As = 'div', className = '', children, ...props }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <As onMouseMove={onMove} className={`warm-glow ${className}`} {...props}>
      {children}
    </As>
  );
}
