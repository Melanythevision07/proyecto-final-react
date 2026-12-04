/**
 * Presenta el catálogo y permite filtrar cursos por estado, modalidad y área.
 * Mantiene `statusFilter`, `accessFilter` y `categoryFilter` con useState; los
 * datos provienen de `coursesData` y `globalSearch` llega desde el encabezado.
 *
 * @param {object} props Opciones de búsqueda y navegación al aula.
 * @param {(course: object) => void} props.onSelectCourse Selecciona un curso.
 * @param {string} [props.globalSearch=''] Texto global aplicado al catálogo.
 */
import React, { useState } from 'react';
import { BookOpen, Clock, User, PlayCircle, SearchX, Tag } from 'lucide-react';
import { coursesData } from '../data/mockData';

export default function Cursos({ onSelectCourse, globalSearch = '' }) {
  const [statusFilter, setStatusFilter] = useState('Todos');
  const [accessFilter, setAccessFilter] = useState('Todos');
  const [categoryFilter, setCategoryFilter] = useState('Todas');

  const categories = ['Todas', ...new Set(coursesData.map((c) => c.category))];

  const filtered = coursesData.filter((c) => {
    const matchStatus = statusFilter === 'Todos' || c.status === statusFilter;
    const matchAccess = accessFilter === 'Todos' || c.accessType === accessFilter;
    const matchCategory = categoryFilter === 'Todas' || c.category === categoryFilter;
    const q = globalSearch.trim().toLowerCase();
    const matchSearch =
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      c.instructor.toLowerCase().includes(q);
    return matchStatus && matchAccess && matchCategory && matchSearch;
  });

  const resetFilters = () => {
    setStatusFilter('Todos');
    setAccessFilter('Todos');
    setCategoryFilter('Todas');
  };

  return (
    <div className="space-y-6">
      <div className="ea-card p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {['Todos', 'En curso', 'Aprobado'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                  statusFilter === status
                    ? 'bg-anthracite text-smoke'
                    : 'bg-smoke text-slate-nav hover:text-anthracite border border-silver/60'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {['Todos', 'Gratuito', 'De pago'].map((access) => (
              <button
                key={access}
                onClick={() => setAccessFilter(access)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition border ${
                  accessFilter === access
                    ? 'bg-marigold text-anthracite border-marigold'
                    : 'bg-surface text-slate-nav border-silver hover:border-slate-nav'
                }`}
              >
                {access}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-silver/50">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                  categoryFilter === cat
                    ? 'bg-slate-nav text-white'
                    : 'bg-smoke/70 text-slate-nav hover:bg-smoke hover:text-anthracite'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="text-xs font-semibold text-slate-nav">
            Mostrando {filtered.length} de {coursesData.length} cursos
          </span>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="ea-card p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-smoke text-slate-nav flex items-center justify-center mx-auto">
            <SearchX className="w-6 h-6" />
          </div>
          <h3 className="text-base font-extrabold text-anthracite">No encontramos cursos con esos filtros</h3>
          <p className="text-sm text-slate-nav max-w-md mx-auto">
            Prueba combinando otra área de conocimiento o restablece los filtros activos para ver todo el catálogo.
          </p>
          <button onClick={resetFilters} className="ea-btn-primary px-4 py-2 rounded-xl text-xs">
            Restablecer filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((course) => (
            <article key={course.id} className="ea-card ea-card-hover p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-anthracite bg-smoke px-2.5 py-1 rounded-lg border border-silver/50">
                    {course.category}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                      course.accessType === 'Gratuito'
                        ? 'bg-marigold/20 text-anthracite border border-marigold/50'
                        : 'bg-anthracite text-smoke'
                    }`}
                  >
                    <Tag className="w-3 h-3" />
                    {course.price}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-anthracite leading-snug">{course.title}</h3>
                <p className="text-xs text-slate-nav mt-2 leading-relaxed line-clamp-2">
                  {course.description}
                </p>

                <div className="mt-4 space-y-2 text-xs text-slate-nav">
                  <p className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-slate-nav shrink-0" />
                    <span className="font-semibold text-anthracite">{course.instructor}</span>
                    <span>• {course.instructorRole}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-slate-nav shrink-0" />
                    <span>{course.duration} • {course.schedule}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <BookOpen className="w-3.5 h-3.5 text-slate-nav shrink-0" />
                    <span>{course.completedModules} de {course.modules} módulos completados</span>
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-silver/50">
                <div className="flex justify-between text-xs font-bold text-anthracite mb-1.5">
                  <span>Avance del curso</span>
                  <span>{course.progress}%</span>
                </div>
                <div className="w-full bg-smoke h-2 rounded-full overflow-hidden border border-silver/40 mb-4">
                  <div
                    className="bg-marigold h-full rounded-full transition-all"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>

                <button
                  onClick={() => onSelectCourse(course)}
                  className="ea-btn-primary w-full py-2.5 rounded-xl text-sm flex items-center justify-center gap-2"
                >
                  <PlayCircle className="w-4 h-4" /> Entrar al Aula Virtual
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
