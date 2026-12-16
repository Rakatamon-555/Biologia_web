import { useState } from 'react';

// Imagen con respaldo: si la fotografía principal no carga, intenta una alternativa.
export default function SafeImage({ src, fallback, alt = '', className = '', ...props }) {
  const [current, setCurrent] = useState(src);
  const [failed, setFailed] = useState(false);

  if (failed) return null;

  return (
    <img
      src={current}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => {
        if (fallback && current !== fallback) {
          setCurrent(fallback);
        } else {
          setFailed(true);
        }
      }}
      {...props}
    />
  );
}
