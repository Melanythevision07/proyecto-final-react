import React from 'react';
import { Eye, Ear, Hand, Brain, Sun, Moon, RotateCcw } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';

function AccessibleToggle({ id, label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-silver/40 last:border-b-0">
      <div className="min-w-0">
        <label htmlFor={id} className="text-sm font-bold text-anthracite block cursor-pointer">
          {label}
        </label>
        <p className="text-xs text-slate-nav mt-0.5">{description}</p>
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors ${
          checked
            ? 'bg-[#F19D21] border-[#F19D21]'
            : 'bg-smoke border-silver'
        }`}
      >
        <span
          className={`inline-block h-5 w-5 transform rounded-full transition-transform ${
            checked
              ? 'translate-x-6 bg-[#222C35]'
              : 'translate-x-1 bg-[#4E5B68]'
          }`}
        />
      </button>
    </div>
  );
}

/**
 * Ofrece los controles de tema y preferencias de accesibilidad agrupados
 * por necesidades visuales, auditivas, motrices y cognitivas. Lee y actualiza
 * sus valores mediante el Contexto de Accesibilidad.
 *
 * @returns {JSX.Element} Panel de ajustes de accesibilidad sin props externas.
 */
export default function AccessibilitySettings() {
  const { prefs, togglePref, updatePref, toggleTheme, resetAll, notify } = useAccessibility();

  const handleToggle = (key, label) => {
    const next = !prefs[key];
    togglePref(key);
    notify(`${label}: ${next ? 'activado' : 'desactivado'}`);
  };

  return (
    <div className="space-y-6">
      {/* Tema Global */}
      <section className="ea-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-extrabold text-anthracite">Apariencia Global</h3>
          <p className="text-xs text-slate-nav mt-0.5">
            Alterna entre Modo Claro (Blanco humo) y Modo Oscuro (Antracita) con contraste WCAG 2.1 AA.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              if (prefs.theme !== 'light') toggleTheme();
              notify('Modo claro activado');
            }}
            className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 border transition ${
              prefs.theme === 'light'
                ? 'bg-[#F19D21] text-[#222C35] border-[#F19D21]'
                : 'bg-smoke text-slate-nav border-silver'
            }`}
          >
            <Sun className="w-4 h-4" /> Modo Claro
          </button>
          <button
            type="button"
            onClick={() => {
              if (prefs.theme !== 'dark') toggleTheme();
              notify('Modo oscuro activado');
            }}
            className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 border transition ${
              prefs.theme === 'dark'
                ? 'bg-[#F19D21] text-[#222C35] border-[#F19D21]'
                : 'bg-smoke text-slate-nav border-silver'
            }`}
          >
            <Moon className="w-4 h-4" /> Modo Oscuro
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. Visual */}
        <section className="ea-card p-6 space-y-2" aria-labelledby="a11y-visual-title">
          <div className="flex items-center gap-2.5 pb-2 border-b border-silver/50">
            <div className="w-9 h-9 rounded-full bg-smoke flex items-center justify-center text-anthracite">
              <Eye className="w-4 h-4 text-marigold" />
            </div>
            <div>
              <h4 id="a11y-visual-title" className="text-base font-extrabold text-anthracite">
                Accesibilidad Visual
              </h4>
              <p className="text-xs text-slate-nav">Contraste, escala tipográfica y lectores de pantalla</p>
            </div>
          </div>

          <AccessibleToggle
            id="toggle-high-contrast"
            label="Modo de alto contraste"
            description="Refuerza bordes y elimina transparencias para máxima legibilidad."
            checked={prefs.highContrast}
            onChange={() => handleToggle('highContrast', 'Modo de alto contraste')}
          />

          <div className="py-3 border-b border-silver/40 space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="font-scale-range" className="text-sm font-bold text-anthracite">
                Escalado de tamaño de fuente
              </label>
              <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-marigold/20 text-anthracite">
                {prefs.fontScale}%
              </span>
            </div>
            <input
              id="font-scale-range"
              type="range"
              min="100"
              max="200"
              step="25"
              value={prefs.fontScale}
              onChange={(e) => {
                const val = Number(e.target.value);
                updatePref('fontScale', val);
                notify(`Tamaño de fuente ajustado al ${val}%`);
              }}
              className="w-full accent-[#F19D21] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-nav font-semibold">
              <span>100%</span>
              <span>125%</span>
              <span>150%</span>
              <span>175%</span>
              <span>200%</span>
            </div>
          </div>

          <AccessibleToggle
            id="toggle-text-spacing"
            label="Mayor espaciado de texto"
            description="Amplía el interlineado y separación entre letras y palabras."
            checked={prefs.textSpacing}
            onChange={() => handleToggle('textSpacing', 'Mayor espaciado de texto')}
          />

          <AccessibleToggle
            id="toggle-screen-reader"
            label="Optimización para lectores de pantalla"
            description="Activa anuncios ARIA en vivo para cambios de estado y navegación."
            checked={prefs.screenReaderMode}
            onChange={() => handleToggle('screenReaderMode', 'Optimización para lectores de pantalla')}
          />
        </section>

        {/* 2. Auditiva */}
        <section className="ea-card p-6 space-y-2" aria-labelledby="a11y-auditory-title">
          <div className="flex items-center gap-2.5 pb-2 border-b border-silver/50">
            <div className="w-9 h-9 rounded-full bg-smoke flex items-center justify-center text-anthracite">
              <Ear className="w-4 h-4 text-marigold" />
            </div>
            <div>
              <h4 id="a11y-auditory-title" className="text-base font-extrabold text-anthracite">
                Accesibilidad Auditiva
              </h4>
              <p className="text-xs text-slate-nav">Subtítulos, transcripciones y alertas visuales</p>
            </div>
          </div>

          <AccessibleToggle
            id="toggle-auto-captions"
            label="Subtítulos automáticos (CC)"
            description="Muestra subtítulos sincronizados en el reproductor del Aula Virtual."
            checked={prefs.autoCaptions}
            onChange={() => handleToggle('autoCaptions', 'Subtítulos automáticos')}
          />

          <AccessibleToggle
            id="toggle-transcript"
            label="Transcripciones interactivas"
            description="Habilita el panel de texto completo de cada lección."
            checked={prefs.interactiveTranscript}
            onChange={() => handleToggle('interactiveTranscript', 'Transcripciones interactivas')}
          />

          <AccessibleToggle
            id="toggle-visual-alerts"
            label="Alertas visuales en pantalla"
            description="Muestra notificaciones visuales flotantes en lugar de depender de audio."
            checked={prefs.visualAlerts}
            onChange={() => handleToggle('visualAlerts', 'Alertas visuales')}
          />
        </section>

        {/* 3. Motriz */}
        <section className="ea-card p-6 space-y-2" aria-labelledby="a11y-motor-title">
          <div className="flex items-center gap-2.5 pb-2 border-b border-silver/50">
            <div className="w-9 h-9 rounded-full bg-smoke flex items-center justify-center text-anthracite">
              <Hand className="w-4 h-4 text-marigold" />
            </div>
            <div>
              <h4 id="a11y-motor-title" className="text-base font-extrabold text-anthracite">
                Accesibilidad Motriz
              </h4>
              <p className="text-xs text-slate-nav">Navegación por teclado, áreas amplias y sin tiempo límite</p>
            </div>
          </div>

          <AccessibleToggle
            id="toggle-enhanced-focus"
            label="Indicadores de foco reforzados"
            description="Resalta con anillo de alto contraste el elemento activo al tabular."
            checked={prefs.enhancedFocus}
            onChange={() => handleToggle('enhancedFocus', 'Indicadores de foco reforzados')}
          />

          <AccessibleToggle
            id="toggle-large-targets"
            label="Áreas de clic ampliadas"
            description="Aumenta el tamaño mínimo de botones, enlaces y controles."
            checked={prefs.largeTargets}
            onChange={() => handleToggle('largeTargets', 'Áreas de clic ampliadas')}
          />

          <AccessibleToggle
            id="toggle-disable-timers"
            label="Desactivar temporizadores en evaluaciones"
            description="Permite responder prácticas y exámenes sin límite de tiempo."
            checked={prefs.disableTimers}
            onChange={() => handleToggle('disableTimers', 'Desactivar temporizadores')}
          />

          <AccessibleToggle
            id="toggle-no-drag"
            label="Modo alternativo sin arrastrar y soltar"
            description="Sustituye interacciones drag & drop por botones accesibles."
            checked={prefs.noDragDrop}
            onChange={() => handleToggle('noDragDrop', 'Modo sin arrastrar y soltar')}
          />
        </section>

        {/* 4. Cognitiva y Neurodivergencia */}
        <section className="ea-card p-6 space-y-2" aria-labelledby="a11y-cognitive-title">
          <div className="flex items-center gap-2.5 pb-2 border-b border-silver/50">
            <div className="w-9 h-9 rounded-full bg-smoke flex items-center justify-center text-anthracite">
              <Brain className="w-4 h-4 text-marigold" />
            </div>
            <div>
              <h4 id="a11y-cognitive-title" className="text-base font-extrabold text-anthracite">
                Cognitiva y Neurodivergencia
              </h4>
              <p className="text-xs text-slate-nav">Lectura enfocada, dislexia, bajo deslumbramiento y sin animaciones</p>
            </div>
          </div>

          <AccessibleToggle
            id="toggle-focus-reading"
            label="Modo de lectura enfocada"
            description="Oculta elementos decorativos y bloques secundarios para evitar distracciones."
            checked={prefs.focusReading}
            onChange={() => handleToggle('focusReading', 'Modo de lectura enfocada')}
          />

          <AccessibleToggle
            id="toggle-dyslexia-font"
            label="Tipografía legible para dislexia"
            description="Aplica fuente de alta diferenciación de caracteres y espaciado cómodo."
            checked={prefs.dyslexiaFont}
            onChange={() => handleToggle('dyslexiaFont', 'Tipografía para dislexia')}
          />

          <AccessibleToggle
            id="toggle-low-glare"
            label="Fondos de bajo deslumbramiento"
            description="Suaviza el brillo de las superficies para reducir la fatiga visual."
            checked={prefs.lowGlare}
            onChange={() => handleToggle('lowGlare', 'Fondos de bajo deslumbramiento')}
          />

          <AccessibleToggle
            id="toggle-reduce-motion"
            label="Desactivar animaciones (Reduce Motion)"
            description="Detiene transiciones, desplazamientos suaves y efectos de movimiento."
            checked={prefs.reduceMotion}
            onChange={() => handleToggle('reduceMotion', 'Desactivar animaciones')}
          />
        </section>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            resetAll();
            notify('Preferencias restablecidas a valores predeterminados');
          }}
          className="ea-btn-secondary px-5 py-2.5 text-xs flex items-center gap-2"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Restablecer preferencias
        </button>
      </div>
    </div>
  );
}
