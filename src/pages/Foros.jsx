/**
 * Presenta los debates, permite responder y crear nuevos temas durante la
 * sesión actual. Inicializa `forums` desde `forumsData` y usa `currentUser`
 * como autor de los nuevos temas. useState gestiona `comment`, `activeForumId`,
 * `replyError`, `newModalOpen`, `newTitle`, `newCategory`, `newDesc` y `newError`.
 *
 * @returns {JSX.Element} Lista de debates y formularios de interacción.
 */
import React, { useState } from 'react';
import { MessageSquare, PlusCircle, X, MessagesSquare } from 'lucide-react';
import { forumsData, currentUser } from '../data/mockData';

export default function Foros() {
  const [forums, setForums] = useState(forumsData);
  const [comment, setComment] = useState('');
  const [activeForumId, setActiveForumId] = useState(null);
  const [replyError, setReplyError] = useState('');
  const [newModalOpen, setNewModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Tecnología');
  const [newDesc, setNewDesc] = useState('');
  const [newError, setNewError] = useState('');

  const handleReply = (id) => {
    if (!comment.trim()) {
      setReplyError('Escribe un comentario antes de publicar.');
      return;
    }
    setForums((prev) =>
      prev.map((f) => (f.id === id ? { ...f, replies: f.replies + 1, lastActivity: 'Justo ahora' } : f))
    );
    setComment('');
    setReplyError('');
    setActiveForumId(null);
  };

  const handleCreateThread = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDesc.trim()) {
      setNewError('Completa el título y la descripción del debate.');
      return;
    }
    const created = {
      id: `FRM-${Date.now()}`,
      title: newTitle.trim(),
      course: `Comunidad • ${newCategory}`,
      author: currentUser.name,
      replies: 0,
      lastActivity: 'Justo ahora',
      status: 'Abierto',
      category: newCategory,
      description: newDesc.trim(),
    };
    setForums((prev) => [created, ...prev]);
    setNewTitle('');
    setNewDesc('');
    setNewError('');
    setNewModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="ea-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-extrabold text-anthracite text-base">Debates y Comunidad</h3>
          <p className="text-xs text-slate-nav mt-0.5">
            Comparte dudas, casos de estudio y proyectos entre distintas disciplinas
          </p>
        </div>
        <button
          onClick={() => setNewModalOpen(true)}
          className="ea-btn-primary px-4 py-2.5 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shrink-0"
        >
          <PlusCircle className="w-4 h-4" /> Nuevo Debate
        </button>
      </div>

      {forums.length === 0 ? (
        <div className="ea-card p-12 text-center space-y-2">
          <MessagesSquare className="w-8 h-8 text-slate-nav mx-auto" />
          <h4 className="font-extrabold text-anthracite">No hay debates publicados</h4>
          <p className="text-sm text-slate-nav">Inicia el primer tema de conversación para la comunidad.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {forums.map((forum) => (
            <article key={forum.id} className="ea-card ea-card-hover p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-bold text-anthracite bg-smoke border border-silver/60 px-2.5 py-1 rounded-lg">
                  {forum.course}
                </span>
                <span className="text-xs text-slate-nav">Última actividad: {forum.lastActivity}</span>
              </div>

              <h3 className="text-lg font-extrabold text-anthracite">{forum.title}</h3>
              <p className="text-sm text-slate-nav mt-2 leading-relaxed">{forum.description}</p>

              <div className="mt-4 pt-4 border-t border-silver/50 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-slate-nav">
                  Iniciado por <span className="font-bold text-anthracite">{forum.author}</span> •{' '}
                  <span className="font-bold text-anthracite">{forum.replies} respuestas</span>
                </div>

                <button
                  onClick={() => {
                    setActiveForumId(activeForumId === forum.id ? null : forum.id);
                    setReplyError('');
                  }}
                  className="text-xs font-bold text-anthracite bg-smoke hover:bg-marigold/25 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> Responder
                </button>
              </div>

              {activeForumId === forum.id && (
                <div className="mt-4 space-y-2">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={comment}
                      onChange={(e) => {
                        setComment(e.target.value);
                        setReplyError('');
                      }}
                      placeholder="Escribe tu aporte para la comunidad..."
                      className="flex-1 border border-silver rounded-xl px-3.5 py-2 text-sm"
                    />
                    <button
                      onClick={() => handleReply(forum.id)}
                      className="ea-btn-primary text-xs px-4 py-2 rounded-xl flex items-center justify-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> Publicar
                    </button>
                  </div>
                  {replyError && (
                    <p className="text-xs font-semibold text-anthracite bg-marigold/20 border border-marigold px-3 py-1.5 rounded-lg">
                      {replyError}
                    </p>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      {newModalOpen && (
        <div className="fixed inset-0 bg-anthracite/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <form onSubmit={handleCreateThread} className="ea-card max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-extrabold text-anthracite">Crear Nuevo Debate</h4>
              <button
                type="button"
                onClick={() => setNewModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-nav hover:bg-smoke"
                aria-label="Cerrar modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-nav mb-1">Área de conocimiento</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="w-full border border-silver rounded-xl px-3.5 py-2 text-sm"
              >
                <option value="Tecnología">Tecnología</option>
                <option value="Diseño y Creatividad">Diseño y Creatividad</option>
                <option value="Ciencia de Datos">Ciencia de Datos</option>
                <option value="Negocios">Negocios</option>
                <option value="Idiomas">Idiomas</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-nav mb-1">Título del tema</label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => {
                  setNewTitle(e.target.value);
                  setNewError('');
                }}
                placeholder="Ej. Mejores prácticas para portafolios multidisciplinarios"
                className="w-full border border-silver rounded-xl px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-nav mb-1">Descripción</label>
              <textarea
                rows={3}
                value={newDesc}
                onChange={(e) => {
                  setNewDesc(e.target.value);
                  setNewError('');
                }}
                placeholder="Comparte el contexto o pregunta principal..."
                className="w-full border border-silver rounded-xl px-3.5 py-2 text-sm"
              />
            </div>

            {newError && (
              <p className="text-xs font-semibold text-anthracite bg-marigold/20 border border-marigold px-3 py-2 rounded-xl">
                {newError}
              </p>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setNewModalOpen(false)} className="ea-btn-secondary px-4 py-2 rounded-xl text-sm">
                Cancelar
              </button>
              <button type="submit" className="ea-btn-primary px-5 py-2 rounded-xl text-sm">
                Publicar Debate
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
