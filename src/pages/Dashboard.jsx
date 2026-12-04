/**
 * Resume el avance académico, los cursos recientes y las actividades activas.
 * Calcula las actividades pendientes a partir de `tasksData` y presenta los
 * cursos y el perfil definidos en `mockData.js`; no mantiene estado propio.
 *
 * @param {object} props Acciones para navegar a otros módulos.
 * @param {(tab: string) => void} props.setActiveTab Cambia el módulo visible.
 * @param {(course: object) => void} [props.onSelectCourse] Selecciona un curso
 *   para abrir su aula virtual.
 */
import React from 'react';
import { BookOpen, CheckCircle2, Clock, Award, ArrowRight, Flame, Compass } from 'lucide-react';
import { coursesData, tasksData, currentUser } from '../data/mockData';

export default function Dashboard({ setActiveTab, onSelectCourse }) {
  const pendingTasks = tasksData.filter((t) => t.status === 'Pendiente' || t.status === 'En progreso').length;

  return (
    <div className="space-y-6">
      <section className="ea-banner rounded-2xl p-6 sm:p-8 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-ea-md">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-slate-nav/70 border border-silver/25 text-smoke text-xs font-semibold px-3.5 py-1.5 rounded-full">
            <Flame className="w-3.5 h-3.5 text-marigold" />
            <span>Racha de {currentUser.streakDays} días • {currentUser.weeklyHours}h esta semana</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            ¡Bienvenido de nuevo, {currentUser.name.split(' ')[0]}!
          </h3>
          <p className="text-smoke/85 text-sm sm:text-base leading-relaxed">
            Tienes {pendingTasks} actividades activas esta semana en tu ruta multidisciplinaria. Retoma tu clase o explora nuevos cursos gratuitos y especializados.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0 w-full lg:w-auto">
          <button
            onClick={() => setActiveTab('aula')}
            className="ea-btn-primary px-5 py-3 rounded-xl text-sm flex items-center justify-center gap-2 flex-1 sm:flex-initial"
          >
            Continuar aprendiendo <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => setActiveTab('cursos')}
            className="px-5 py-3 rounded-xl text-sm font-semibold bg-slate-nav/60 hover:bg-slate-nav text-white border border-silver/30 flex items-center justify-center gap-2 transition flex-1 sm:flex-initial"
          >
            <Compass className="w-4 h-4 text-marigold" /> Explorar catálogo
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="ea-card ea-card-hover p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-nav">Cursos Inscritos</span>
            <div className="w-9 h-9 rounded-xl bg-smoke flex items-center justify-center text-anthracite">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-anthracite">{coursesData.length}</p>
          <p className="text-xs text-slate-nav mt-1.5">4 en curso • 1 completado</p>
        </div>

        <div className="ea-card ea-card-hover p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-nav">Progreso Global</span>
            <div className="w-9 h-9 rounded-xl bg-marigold/20 flex items-center justify-center text-anthracite">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-anthracite">{currentUser.progress}%</p>
          <p className="text-xs font-semibold text-slate-nav mt-1.5">+6% frente al mes pasado</p>
        </div>

        <div className="ea-card ea-card-hover p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-nav">Actividades Activas</span>
            <div className="w-9 h-9 rounded-xl bg-smoke flex items-center justify-center text-anthracite">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-anthracite">{pendingTasks}</p>
          <p className="text-xs text-slate-nav mt-1.5">Próxima entrega: 06 Dic</p>
        </div>

        <div className="ea-card ea-card-hover p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-nav">Certificados</span>
            <div className="w-9 h-9 rounded-xl bg-anthracite flex items-center justify-center text-marigold">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-anthracite">2</p>
          <p className="text-xs text-slate-nav mt-1.5">Disponibles para descarga</p>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="ea-card p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h4 className="font-extrabold text-anthracite text-base">Tus Cursos en Progreso</h4>
              <p className="text-xs text-slate-nav mt-0.5">Selecciona un curso para abrir el aula</p>
            </div>
            <button
              onClick={() => setActiveTab('cursos')}
              className="text-xs font-bold text-anthracite bg-smoke hover:bg-marigold/25 px-3 py-1.5 rounded-lg transition"
            >
              Ver catálogo
            </button>
          </div>
          <div className="space-y-4">
            {coursesData.slice(0, 4).map((course) => (
              <button
                key={course.id}
                onClick={() => (onSelectCourse ? onSelectCourse(course) : setActiveTab('aula'))}
                className="w-full text-left p-3 rounded-xl border border-silver/50 hover:border-marigold hover:bg-smoke/50 transition group"
              >
                <div className="flex justify-between items-center text-sm mb-2 gap-3">
                  <span className="font-bold text-anthracite truncate group-hover:text-anthracite">
                    {course.title}
                  </span>
                  <span className="font-extrabold text-anthracite shrink-0">{course.progress}%</span>
                </div>
                <div className="w-full bg-smoke h-2 rounded-full overflow-hidden border border-silver/30">
                  <div
                    className="bg-marigold h-full rounded-full transition-all duration-300"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between mt-2 text-[11px] text-slate-nav">
                  <span>{course.category}</span>
                  <span>{course.completedModules}/{course.modules} módulos</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="ea-card p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h4 className="font-extrabold text-anthracite text-base">Agenda de Actividades</h4>
              <p className="text-xs text-slate-nav mt-0.5">Entregas prácticas y evaluaciones</p>
            </div>
            <button
              onClick={() => setActiveTab('tareas')}
              className="text-xs font-bold text-anthracite bg-smoke hover:bg-marigold/25 px-3 py-1.5 rounded-lg transition"
            >
              Ver todas
            </button>
          </div>
          <div className="divide-y divide-silver/40">
            {tasksData.map((t) => {
              const isDone = t.status === 'Calificado' || t.status === 'Entregado';
              return (
                <div key={t.id} className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-anthracite truncate">{t.title}</p>
                    <p className="text-xs text-slate-nav mt-0.5 truncate">
                      {t.course} • Límite: {t.dueDate}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full shrink-0 border ${
                      isDone
                        ? 'bg-smoke text-anthracite border-silver'
                        : 'bg-marigold/20 text-anthracite border-marigold/50'
                    }`}
                  >
                    {t.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
