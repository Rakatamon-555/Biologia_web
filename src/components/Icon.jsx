export default function Icon({ name, className = '', ...props }) {
  return (
    <svg className={`icon${className ? ` ${className}` : ''}`} aria-hidden="true" {...props}>
      <use href={`#${name}`} />
    </svg>
  );
}

export function BrandMark({ className = '' }) {
  return (
    <span className={`brand__mark${className ? ` ${className}` : ''}`} aria-hidden="true">
      <svg viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="22.5" fill="none" stroke="currentColor" strokeWidth="1.4" opacity=".5" />
        <g fill="currentColor">
          <path d="M24 35.5c-5.2 0-9-3.4-9-7.7 0-3.6 2.7-5.7 5.3-6.8 1.3-.5 2.4-1.4 3.7-1.4s2.4.9 3.7 1.4c2.6 1.1 5.3 3.2 5.3 6.8 0 4.3-3.8 7.7-9 7.7Z" />
          <ellipse cx="12.5" cy="22.5" rx="3.5" ry="4.8" transform="rotate(-28 12.5 22.5)" />
          <ellipse cx="19" cy="14.5" rx="3.6" ry="4.8" transform="rotate(-10 19 14.5)" />
          <ellipse cx="29" cy="14.5" rx="3.6" ry="4.8" transform="rotate(10 29 14.5)" />
          <ellipse cx="35.5" cy="22.5" rx="3.5" ry="4.8" transform="rotate(28 35.5 22.5)" />
        </g>
      </svg>
    </span>
  );
}

export function Brand({ href = '#inicio', footer = false, onClick }) {
  return (
    <a
      href={href}
      className={`brand${footer ? ' brand--footer' : ''}`}
      aria-label="YAGUARÍ, volver al inicio"
      onClick={onClick}
    >
      <BrandMark />
      <span className="brand__text">
        <strong>YAGUARÍ</strong>
        <small>Conservación · Ecuador</small>
      </span>
    </a>
  );
}
