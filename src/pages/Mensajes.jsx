/**
 * Muestra la bandeja y el contenido del mensaje seleccionado, y permite
 * redactar una respuesta de demostración. Inicializa `messages` y `selected`
 * desde `messagesData`; useState también gestiona `reply`, `sentNotice` y
 * `errorMsg`. Marcar un mensaje como leído solo actualiza el estado local.
 *
 * @returns {JSX.Element} Bandeja de entrada o su estado vacío.
 */
import React, { useState } from 'react';
import { Send, Mail, MailOpen, Inbox } from 'lucide-react';
import { messagesData } from '../data/mockData';

export default function Mensajes() {
  const [messages, setMessages] = useState(messagesData);
  const [selected, setSelected] = useState(messagesData[0]);
  const [reply, setReply] = useState('');
  const [sentNotice, setSentNotice] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSelect = (msg) => {
    setSelected(msg);
    setSentNotice(false);
    setErrorMsg('');
    setMessages((prev) =>
      prev.map((m) => (m.id === msg.id ? { ...m, unread: false } : m))
    );
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!reply.trim()) {
      setErrorMsg('Escribe un mensaje antes de enviar.');
      return;
    }
    setReply('');
    setErrorMsg('');
    setSentNotice(true);
  };

  if (!messages.length) {
    return (
      <div className="ea-card p-12 text-center space-y-2">
        <Inbox className="w-8 h-8 text-slate-nav mx-auto" />
        <h3 className="text-base font-extrabold text-anthracite">Bandeja vacía</h3>
        <p className="text-sm text-slate-nav">No tienes mensajes en este momento.</p>
      </div>
    );
  }

  return (
    <div className="ea-card overflow-hidden grid grid-cols-1 md:grid-cols-3 min-h-[520px]">
      <div className="border-b md:border-b-0 md:border-r border-silver/70 divide-y divide-silver/40 bg-smoke/30">
        {messages.map((msg) => (
          <button
            key={msg.id}
            onClick={() => handleSelect(msg)}
            className={`w-full text-left p-4 transition hover:bg-smoke/80 ${
              selected.id === msg.id ? 'bg-surface border-l-4 border-marigold' : ''
            }`}
          >
            <div className="flex items-center justify-between text-xs text-slate-nav mb-1">
              <span className="font-bold text-anthracite flex items-center gap-1.5 truncate pr-2">
                {msg.unread ? (
                  <Mail className="w-3.5 h-3.5 text-marigold shrink-0" />
                ) : (
                  <MailOpen className="w-3.5 h-3.5 text-slate-nav shrink-0" />
                )}
                <span className="truncate">{msg.sender}</span>
              </span>
              <span className="shrink-0">{msg.time}</span>
            </div>
            <p className="text-sm font-extrabold text-anthracite truncate">{msg.subject}</p>
            <p className="text-xs text-slate-nav truncate mt-0.5">{msg.preview}</p>
          </button>
        ))}
      </div>

      <div className="md:col-span-2 p-6 flex flex-col justify-between bg-surface">
        <div>
          <div className="border-b border-silver/50 pb-4 mb-5">
            <span className="text-xs font-bold text-anthracite bg-smoke border border-silver/60 px-2.5 py-1 rounded-lg">
              {selected.role}
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-anthracite mt-2.5">{selected.subject}</h3>
            <p className="text-xs text-slate-nav mt-1">De: {selected.sender} • {selected.time}</p>
          </div>
          <p className="text-sm text-anthracite whitespace-pre-line leading-relaxed">
            {selected.body}
          </p>
        </div>

        <form onSubmit={handleSend} className="mt-6 pt-4 border-t border-silver/50">
          {sentNotice && (
            <p className="text-xs font-bold text-anthracite bg-smoke border border-silver px-3 py-2 rounded-xl mb-3">
              ✓ Respuesta enviada a {selected.sender}.
            </p>
          )}
          {errorMsg && (
            <p className="text-xs font-bold text-anthracite bg-marigold/20 border border-marigold px-3 py-2 rounded-xl mb-3">
              {errorMsg}
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={reply}
              onChange={(e) => {
                setReply(e.target.value);
                setErrorMsg('');
              }}
              placeholder="Escribe una respuesta para tu mentor o compañero..."
              className="flex-1 border border-silver rounded-xl px-4 py-2.5 text-sm"
            />
            <button
              type="submit"
              className="ea-btn-primary px-5 py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 shrink-0"
            >
              <Send className="w-4 h-4" /> Enviar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
