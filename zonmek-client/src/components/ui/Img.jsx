import { useState } from 'react';

/** Tembel yüklenen, yüklenirken krem tonda yer tutan görsel */
export default function Img({ image, alt = '', thumb = false, className = '', imgClassName = '', priority = false, sizes }) {
  const [loaded, setLoaded] = useState(false);
  const src = image ? (thumb ? image.thumbUrl || image.url : image.url) : null;
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} overflow-hidden bg-cream dark:bg-bg-alt ${className}`}>
      {src && (
        <img
          src={src}
          srcSet={image.thumbUrl && !thumb ? `${image.thumbUrl} 720w, ${image.url} ${image.width || 1920}w` : undefined}
          sizes={sizes}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : undefined}
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      )}
      {!loaded && <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-cream to-sand/40 dark:from-bg-alt dark:to-surface" />}
    </div>
  );
}
