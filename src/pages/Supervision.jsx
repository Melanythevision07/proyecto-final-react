/**
 * Resume indicadores de calidad académica e hitos de mejora continua. Los
 * arreglos `metrics` y `milestones` se definen en esta vista; no utiliza
 * useState, `mockData.js` ni el contexto de accesibilidad.
 *
 * @returns {JSX.Element} Panel estático de indicadores e hitos.
 */
import React from 'react';
import { ShieldCheck, Users, TrendingUp, Award } from 'lucide-react';

export default function Supervision() {
  const metrics = [
    {
      label: 'Tasa de Finalización',
      value: '92.4%',
      status: 'Por encima de meta',
      icon: ShieldCheck,
    },
    {
      label: 'Participación en Comunidad',
      value: '84.1%',
      status: 'Crecimiento mensual',
      icon: Users,
    },
    {
      label: 'Satisfacción de Cursos',
      value: '4.9 / 5.0',
      status: 'Evaluación verificada',
      icon: TrendingUp,
    },
  ];

  const milestones = [
    {
      title: 'Actualización de Rutas Multidisciplinarias 2026',
      detail: 'Incorporación de nuevos módulos en Diseño de Producto, Negocios Digitales y Analítica de Datos.',
      tag: 'Catálogo',
    },
    {
      title: 'Sistema de Certificados Digitales Verificables',
      detail: 'Emisión automática de credenciales con código único para estudiantes de cursos gratuitos y pro.',
      tag: 'Calidad',
    },
    {
      title: 'Mentorías en Vivo y Retroalimentación Continua',
      detail: 'Seguimiento semanal de proyectos prácticos con especialistas activos de cada industria.',
      tag: 'Comunidad',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <div key={idx} className="ea-card ea-card-hover p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-nav">{m.label}</span>
                <div className="w-9 h-9 rounded-xl bg-smoke flex items-center justify-center text-anthracite">
                  <Icon className="w-4 h-4 text-marigold" />
                </div>
              </div>
              <p className="text-3xl font-extrabold text-anthracite">{m.value}</p>
              <p className="text-xs text-slate-nav mt-1.5">{m.status}</p>
            </div>
          );
        })}
      </div>

      <div className="ea-card p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-extrabold text-anthracite text-base">Bitácora de Calidad Académica</h3>
            <p className="text-xs text-slate-nav mt-0.5">Hitos recientes de mejora continua en Educa Academic</p>
          </div>
          <Award className="w-5 h-5 text-marigold" />
        </div>

        <div className="space-y-3">
          {milestones.map((item, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-smoke/60 border border-silver/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-bold text-anthracite text-sm">{item.title}</p>
                <p className="text-xs text-slate-nav mt-1 leading-relaxed">{item.detail}</p>
              </div>
              <span className="text-xs font-bold text-anthracite bg-surface border border-silver px-3 py-1 rounded-full shrink-0 self-start sm:self-center">
                {item.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
