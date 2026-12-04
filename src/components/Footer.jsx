import React from 'react';
import BrandLogo from './BrandLogo';

/**
 * Pie de página con la marca y accesos directos al catálogo, la comunidad
 * y los certificados.
 *
 * @param {object} props Propiedades del componente.
 * @param {(tab: string) => void} props.setActiveTab Cambia el módulo visible.
 */
export default function Footer({ setActiveTab }) {
  return (
    <footer className="mt-12 border-t border-silver/70 bg-surface/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
          <BrandLogo variant="light" />
          <p className="text-xs text-slate-nav max-w-md">
            Plataforma independiente de aprendizaje digital multidisciplinario. Formación abierta gratuita y especializada.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-nav">
          <button onClick={() => setActiveTab('cursos')} className="hover:text-anthracite transition">
            Catálogo
          </button>
          <button onClick={() => setActiveTab('foros')} className="hover:text-anthracite transition">
            Comunidad
          </button>
          <button onClick={() => setActiveTab('certificaciones')} className="hover:text-anthracite transition">
            Certificados
          </button>
          <span className="text-silver">|</span>
          <span className="font-normal text-slate-nav">© 2026 Educa Academic</span>
        </div>
      </div>
    </footer>
  );
}
