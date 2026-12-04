/**
 * Lista actividades, filtra por estado y permite registrar una entrega en la
 * sesión actual. Inicializa `tasks` desde `tasksData`; useState también controla
 * `statusFilter`, `modalTask`, `submissionNote` y `formError`.
 *
 * @returns {JSX.Element} Cronograma de actividades y formulario de entrega.
 */
import React, { useState } from 'react';
import { Upload, CheckCircle2, FileCheck, X, ClipboardList } from 'lucide-react';
import { tasksData } from '../data/mockData';

export default function Tareas() {
  const [tasks, setTasks] = useState(tasksData);
  const [statusFilter, setStatusFilter] = useState('Todas');
  const [modalTask, setModalTask] = useState(null);
  const [submissionNote, setSubmissionNote] = useState('');
  const [formError, setFormError] = useState('');

  const filtered = tasks.filter((t) =>
    statusFilter === 'Todas' ? true : t.status === statusFilter
  );

  const handleOpenModal = (task) => {
    setModalTask(task);
    setSubmissionNote('');
    setFormError('');
  };

  const handleDeliver = (e) => {
    e.preventDefault();
    if (!submissionNote.trim()) {
      setFormError('Ingresa un enlace o comentario de entrega antes de enviar.');
      return;
    }
    setTasks((prev) =>
      prev.map((t) => (t.id === modalTask.id ? { ...t, status: 'Entregado' } : t))
    );
    setModalTask(null);
  };

  return (
    <div className="space-y-6">
      <div className="ea-card overflow-hidden">
        <div className="p-5 border-b border-silver/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-extrabold text-anthracite text-base">Cronograma de Actividades y Proyectos</h3>
            <p className="text-xs text-slate-nav mt-0.5">Gestiona tus entregas prácticas y consulta las calificaciones</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {['Todas', 'Pendiente', 'En progreso', 'Entregado', 'Calificado'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  statusFilter === st
                    ? 'bg-anthracite text-smoke'
                    : 'bg-smoke text-slate-nav hover:text-anthracite'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <div className="w-11 h-11 rounded-2xl bg-smoke text-slate-nav flex items-center justify-center mx-auto">
              <ClipboardList className="w-5 h-5" />
            </div>
            <p className="text-sm font-bold text-anthracite">No hay actividades en estado "{statusFilter}"</p>
            <p className="text-xs text-slate-nav">Selecciona otro filtro para visualizar el resto de tus entregas.</p>
          </div>
        ) : (
          <div className="divide-y divide-silver/50">
            {filtered.map((task) => (
              <div
                key={task.id}
                className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-smoke/40 transition"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-slate-nav">{task.id}</span>
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                        task.priority === 'Alta'
                          ? 'bg-marigold/25 text-anthracite'
                          : 'bg-smoke text-slate-nav'
                      }`}
                    >
                      Prioridad {task.priority}
                    </span>
                  </div>
                  <h4 className="font-extrabold text-anthracite">{task.title}</h4>
                  <p className="text-xs text-slate-nav">{task.course} • Fecha límite: {task.dueDate}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {task.score && (
                    <span className="text-xs font-extrabold text-anthracite bg-smoke border border-silver px-3 py-1.5 rounded-xl">
                      Nota: {task.score}
                    </span>
                  )}

                  {task.status === 'Pendiente' || task.status === 'En progreso' ? (
                    <button
                      onClick={() => handleOpenModal(task)}
                      className="ea-btn-primary text-xs px-4 py-2.5 rounded-xl flex items-center gap-2"
                    >
                      <Upload className="w-3.5 h-3.5" /> Entregar Actividad
                    </button>
                  ) : (
                    <span className="flex items-center gap-1.5 text-xs font-bold text-anthracite bg-smoke border border-silver/70 px-3 py-2 rounded-xl">
                      {task.status === 'Calificado' ? (
                        <FileCheck className="w-4 h-4 text-marigold" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4 text-marigold" />
                      )}
                      {task.status}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {modalTask && (
        <div className="fixed inset-0 bg-anthracite/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <form onSubmit={handleDeliver} className="ea-card max-w-lg w-full p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-mono text-slate-nav">{modalTask.id}</span>
                <h4 className="text-lg font-extrabold text-anthracite mt-0.5">Enviar Actividad</h4>
              </div>
              <button
                type="button"
                onClick={() => setModalTask(null)}
                className="p-1.5 rounded-lg text-slate-nav hover:bg-smoke"
                aria-label="Cerrar modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm font-semibold text-anthracite">{modalTask.title}</p>

            <div>
              <label className="block text-xs font-bold text-slate-nav mb-1.5">
                Enlace al proyecto o comentario de entrega
              </label>
              <textarea
                rows={3}
                value={submissionNote}
                onChange={(e) => {
                  setSubmissionNote(e.target.value);
                  setFormError('');
                }}
                placeholder="Ej. https://github.com/usuario/proyecto o notas para tu mentor..."
                className="w-full border border-silver rounded-xl px-3.5 py-2.5 text-sm"
              />
              {formError && (
                <p className="text-xs font-semibold text-anthracite bg-marigold/20 border border-marigold px-3 py-1.5 rounded-lg mt-2">
                  {formError}
                </p>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalTask(null)}
                className="ea-btn-secondary px-4 py-2 rounded-xl text-sm"
              >
                Cancelar
              </button>
              <button type="submit" className="ea-btn-primary px-5 py-2 rounded-xl text-sm">
                Confirmar Entrega
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
