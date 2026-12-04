/**
 * Agrupa los datos de cuenta y los ajustes de accesibilidad del usuario.
 * Inicializa nombre, correo y ubicación desde `currentUser`; useState controla
 * también `section`, `saved` y `error`. Usa el contexto para anunciar el
 * resultado del guardado y renderiza `AccessibilitySettings` en su sección.
 *
 * @returns {JSX.Element} Sección de perfil seleccionada por el usuario.
 */
import React, { useState } from 'react';
import { Sparkles, CheckCircle2, User, Accessibility } from 'lucide-react';
import { currentUser } from '../data/mockData';
import AccessibilitySettings from '../components/AccessibilitySettings';
import { useAccessibility } from '../context/AccessibilityContext';

export default function Perfil() {
  const [section, setSection] = useState('accesibilidad');
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [location, setLocation] = useState(currentUser.location);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const { notify } = useAccessibility();

  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@')) {
      setError('Verifica que tu nombre y correo electrónico sean válidos.');
      setSaved(false);
      return;
    }
    setError('');
    setSaved(true);
    notify('Perfil actualizado correctamente');
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSection('accesibilidad')}
          className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold flex items-center gap-2 transition ${
            section === 'accesibilidad'
              ? 'bg-[#F19D21] text-[#222C35]'
              : 'ea-btn-secondary'
          }`}
        >
          <Accessibility className="w-4 h-4" /> Accesibilidad y Tema
        </button>
        <button
          type="button"
          onClick={() => setSection('cuenta')}
          className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold flex items-center gap-2 transition ${
            section === 'cuenta'
              ? 'bg-[#F19D21] text-[#222C35]'
              : 'ea-btn-secondary'
          }`}
        >
          <User className="w-4 h-4" /> Datos de Cuenta
        </button>
      </div>

      {section === 'accesibilidad' ? (
        <AccessibilitySettings />
      ) : (
        <div className="max-w-3xl ea-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-6 border-b border-silver/60">
            <div className="w-16 h-16 rounded-2xl bg-[#222C35] text-[#F19D21] text-xl font-extrabold flex items-center justify-center shrink-0">
              {currentUser.avatar}
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-extrabold text-anthracite">{name}</h3>
                <span className="inline-flex items-center gap-1 text-xs font-bold bg-marigold/20 text-anthracite px-2.5 py-0.5 rounded-full">
                  <Sparkles className="w-3 h-3 text-marigold" /> {currentUser.membership}
                </span>
              </div>
              <p className="text-sm font-semibold text-slate-nav">{currentUser.role}</p>
              <p className="text-xs text-slate-nav">{currentUser.track}</p>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-nav mb-1.5">ID de Estudiante</label>
                <input
                  type="text"
                  disabled
                  value={currentUser.id}
                  className="w-full bg-smoke/70 border border-silver/70 rounded-xl px-3.5 py-2.5 text-sm text-slate-nav font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-nav mb-1.5">Plan de Suscripción</label>
                <input
                  type="text"
                  disabled
                  value={currentUser.membership}
                  className="w-full bg-smoke/70 border border-silver/70 rounded-xl px-3.5 py-2.5 text-sm text-slate-nav"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-nav mb-1.5">Nombre Completo</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError('');
                  }}
                  className="w-full border border-silver rounded-xl px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-nav mb-1.5">Ubicación</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full border border-silver rounded-xl px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-nav mb-1.5">Correo Electrónico</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  className="w-full border border-silver rounded-xl px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            {error && (
              <p className="text-xs font-bold text-anthracite bg-marigold/20 border border-marigold px-3.5 py-2 rounded-xl">
                {error}
              </p>
            )}

            <div className="flex items-center justify-between pt-2">
              {saved ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-anthracite bg-smoke border border-silver px-3 py-1.5 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 text-marigold" /> Cambios guardados correctamente
                </span>
              ) : (
                <span />
              )}
              <button type="submit" className="ea-btn-primary text-sm px-5 py-2.5">
                Guardar Cambios
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
