/**
 * Muestra las lecciones y recursos de un curso y simula el seguimiento de su
 * progreso. El curso y sus lecciones proceden de `coursesData` y
 * `courseLessonsMap`; consulta `prefs` y `notify` en el contexto de accesibilidad.
 * Sus estados useState son `activeLesson`, `completedIds`, `sessionModalOpen`
 * y `downloadNotice`.
 *
 * @param {object} props Datos del curso seleccionado en la navegación.
 * @param {object|null} props.selectedCourse Curso actual; si falta, se usa el
 *   primer curso de `coursesData`.
 */
import React, { useState } from 'react';
import { Video, FileText, CheckCircle, Circle, Download, ExternalLink, X, Captions, Clock } from 'lucide-react';
import { coursesData, courseLessonsMap } from '../data/mockData';
import { useAccessibility } from '../context/AccessibilityContext';

export default function AulaVirtual({ selectedCourse }) {
  const course = selectedCourse || coursesData[0];
  const lessons = courseLessonsMap[course.id] || courseLessonsMap['CRS-01'];

  const [activeLesson, setActiveLesson] = useState(lessons[0]);
  const [completedIds, setCompletedIds] = useState([1, 2]);
  const [sessionModalOpen, setSessionModalOpen] = useState(false);
  const [downloadNotice, setDownloadNotice] = useState('');
  const { prefs, notify } = useAccessibility();

  const toggleComplete = (id) => {
    const isDone = completedIds.includes(id);
    setCompletedIds((prev) =>
      isDone ? prev.filter((item) => item !== id) : [...prev, id]
    );
    notify(isDone ? 'Lección marcada como pendiente' : 'Lección completada');
  };

  const progressPct = Math.round((completedIds.length / lessons.length) * 100);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-5">
        <div className="bg-[#222C35] rounded-2xl aspect-video flex flex-col items-center justify-center text-white p-6 sm:p-8 relative overflow-hidden border border-white/15 shadow-ea-md">
          <div className="w-16 h-16 rounded-2xl bg-[#F19D21] text-[#222C35] flex items-center justify-center mb-4 shadow-ea-md">
            <Video className="w-8 h-8" />
          </div>
          <span className="text-xs uppercase tracking-widest text-[#F19D21] font-bold">
            {course.code} • {activeLesson.type} • {activeLesson.duration}
          </span>
          <h3 className="text-lg sm:text-2xl font-extrabold text-center mt-2 max-w-xl text-white">
            {activeLesson.title}
          </h3>
          <p className="text-white/80 text-xs sm:text-sm mt-2 text-center max-w-lg">
            Mentor: <span className="font-semibold text-white">{course.instructor}</span> — {activeLesson.summary}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => toggleComplete(activeLesson.id)}
              className="ea-btn-primary px-5 py-2.5 text-sm"
            >
              {completedIds.includes(activeLesson.id) ? 'Lección Completada ✓' : 'Marcar como Completada'}
            </button>
            <button
              type="button"
              onClick={() => setSessionModalOpen(true)}
              className="px-4 py-2.5 rounded-full text-sm font-semibold bg-white/15 hover:bg-white/25 text-white border border-white/25 flex items-center gap-2 transition"
            >
              <ExternalLink className="w-4 h-4 text-[#F19D21]" /> Sala en Vivo
            </button>
          </div>

          {prefs.autoCaptions && (
            <div className="mt-4 px-4 py-2 rounded-xl bg-black/70 border border-white/20 text-xs text-white flex items-center gap-2 max-w-lg text-center">
              <Captions className="w-4 h-4 text-[#F19D21] shrink-0" />
              <span>[CC] En esta lección analizamos: {activeLesson.summary}</span>
            </div>
          )}

          {prefs.disableTimers && (
            <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold bg-[#F19D21]/20 text-[#F19D21] px-3 py-1 rounded-full">
              <Clock className="w-3.5 h-3.5" /> Modo sin límite de tiempo activo
            </span>
          )}
        </div>

        {prefs.interactiveTranscript && (
          <div className="ea-card p-6 space-y-2">
            <h4 className="font-extrabold text-anthracite text-sm flex items-center gap-2">
              <Captions className="w-4 h-4 text-marigold" /> Transcripción Interactiva
            </h4>
            <p className="text-xs text-slate-nav leading-relaxed">
              <strong className="text-anthracite">[00:00]</strong> Bienvenidos a <em>{activeLesson.title}</em>.{' '}
              <strong className="text-anthracite">[02:15]</strong> {activeLesson.summary}{' '}
              <strong className="text-anthracite">[08:40]</strong> Puedes pausar o repasar esta sección a tu propio ritmo.
            </p>
          </div>
        )}

        <div className="ea-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-extrabold text-anthracite">Recursos y Material de Estudio</h4>
            {downloadNotice && (
              <span className="text-xs font-semibold text-anthracite bg-marigold/20 px-3 py-1 rounded-full">
                {downloadNotice}
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: 'Guia_Practica_Modulo.pdf', size: '1.8 MB' },
              { name: 'Plantilla_Trabajo_Educa.zip', size: '420 KB' },
            ].map((doc, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setDownloadNotice(`Descargando ${doc.name}...`);
                  notify(`Descarga iniciada: ${doc.name}`);
                }}
                className="flex items-center justify-between p-3.5 rounded-2xl border border-silver/70 hover:border-marigold hover:bg-smoke/60 transition text-left"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-9 h-9 rounded-xl bg-smoke flex items-center justify-center text-anthracite shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <p className="text-sm font-bold text-anthracite truncate">{doc.name}</p>
                    <p className="text-xs text-slate-nav">{doc.size}</p>
                  </div>
                </div>
                <Download className="w-4 h-4 text-slate-nav shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <aside className="ea-card p-5 h-fit space-y-4">
        <div>
          <h4 className="font-extrabold text-anthracite">Contenido del Curso</h4>
          <p className="text-xs text-slate-nav mt-0.5">{course.title}</p>
          <div className="mt-3">
            <div className="flex justify-between text-xs font-bold text-anthracite mb-1">
              <span>Avance en aula</span>
              <span>{progressPct}%</span>
            </div>
            <div className="w-full bg-smoke h-2 rounded-full overflow-hidden border border-silver/40">
              <div className="bg-[#F19D21] h-full rounded-full transition-all" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {lessons.map((lesson) => {
            const isDone = completedIds.includes(lesson.id);
            const isCurrent = activeLesson.id === lesson.id;
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => setActiveLesson(lesson)}
                className={`w-full text-left p-3.5 rounded-2xl border transition flex items-start gap-3 ${
                  isCurrent
                    ? 'border-marigold bg-smoke/70'
                    : 'border-silver/50 hover:bg-smoke/50'
                }`}
              >
                {isDone ? (
                  <CheckCircle className="w-5 h-5 text-marigold shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-silver shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="text-sm font-bold text-anthracite leading-snug">{lesson.title}</p>
                  <span className="text-xs text-slate-nav mt-1 inline-block">
                    {lesson.type} • {lesson.duration}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {sessionModalOpen && (
        <div className="fixed inset-0 bg-anthracite/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="ea-card max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-extrabold text-anthracite">Sala en Vivo — Educa Academic</h4>
              <button
                type="button"
                onClick={() => setSessionModalOpen(false)}
                className="p-1 rounded-full text-slate-nav hover:bg-smoke"
                aria-label="Cerrar modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-slate-nav leading-relaxed">
              La sesión sincrónica con <span className="font-bold text-anthracite">{course.instructor}</span> está programada en el horario: <span className="font-semibold text-anthracite">{course.schedule}</span>.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setSessionModalOpen(false)} className="ea-btn-secondary px-4 py-2 text-sm">
                Cerrar
              </button>
              <button type="button" onClick={() => setSessionModalOpen(false)} className="ea-btn-primary px-4 py-2 text-sm">
                Recordarme 15 min antes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
