import React from 'react';

/**
 * Renderiza la marca Educa Academic en una variante clara u oscura.
 *
 * @param {object} props Propiedades visuales opcionales.
 * @param {'dark'|'light'} [props.variant='dark'] Fondo esperado para el logo.
 * @param {boolean} [props.showTagline=false] Muestra el lema institucional.
 * @param {boolean} [props.compact=false] Oculta el nombre y el lema.
 */
export default function BrandLogo({ variant = 'dark', showTagline = false, compact = false }) {
  const isDarkBg = variant === 'dark';

  return (
    <div className="flex items-center gap-3 select-none">
      <div className="w-10 h-10 rounded-2xl bg-marigold flex items-center justify-center shadow-sm shrink-0">
        <svg
          viewBox="0 0 32 32"
          className="w-6 h-6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M6 9.5L16 5L26 9.5L16 14L6 9.5Z" fill="#222C35" />
          <path
            d="M9 14.5V21.5C9 23.2 12.1 25 16 25C19.9 25 23 23.2 23 21.5V14.5L16 17.8L9 14.5Z"
            fill="#222C35"
            fillOpacity="0.88"
          />
          <circle cx="25.5" cy="17.5" r="2" fill="#E7F2FB" />
        </svg>
      </div>
      {!compact && (
        <div className="min-w-0">
          <div className="flex items-baseline gap-1">
            <span
              className={`font-extrabold text-lg tracking-tight leading-none ${
                isDarkBg ? 'text-white' : 'text-anthracite'
              }`}
            >
              Educa
            </span>
            <span className="font-bold text-lg tracking-tight leading-none text-marigold">
              Academic
            </span>
          </div>
          {showTagline && (
            <p
              className={`text-[11px] font-medium mt-1 truncate ${
                isDarkBg ? 'text-smoke/75' : 'text-slate-nav'
              }`}
            >
              Educación Digital Abierta
            </p>
          )}
        </div>
      )}
    </div>
  );
}
