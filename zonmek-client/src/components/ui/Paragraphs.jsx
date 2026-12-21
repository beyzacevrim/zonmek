/** Düz metni satır sonlarına göre paragraflara böler (HTML yorumlanmaz, XSS güvenli). */
export default function Paragraphs({ text = '', className = '' }) {
  return text
    .split(/\n+/)
    .filter((p) => p.trim())
    .map((p, i) => (
      <p key={i} className={className}>
        {p}
      </p>
    ));
}
