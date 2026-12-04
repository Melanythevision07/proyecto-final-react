import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'educa_academic_preferences_v1';

/**
 * Preferencias iniciales de apariencia, navegación y accesibilidad.
 * Las propiedades se mantienen como valores booleanos, salvo `theme` y
 * `fontScale`, que identifican el tema activo y el tamaño tipográfico porcentual.
 */
export const defaultAccessibilityState = {
  theme: 'light',
  sidebarCollapsed: false,
  // Visual
  highContrast: false,
  fontScale: 100,
  textSpacing: false,
  screenReaderMode: false,
  // Auditiva
  autoCaptions: false,
  interactiveTranscript: false,
  visualAlerts: true,
  // Motriz
  enhancedFocus: false,
  largeTargets: false,
  disableTimers: false,
  noDragDrop: false,
  // Cognitiva y Neurodivergencia
  focusReading: false,
  dyslexiaFont: false,
  lowGlare: false,
  reduceMotion: false,
};

const AccessibilityContext = createContext(null);

/**
 * Comparte preferencias globales de apariencia y accesibilidad.
 *
 * Inicializa las preferencias desde localStorage, combinándolas con los
 * valores predeterminados para admitir claves nuevas. Cada cambio persiste
 * las preferencias bajo `educa_academic_preferences_v1` y refleja atributos
 * `data-*` y el tamaño de fuente en el elemento raíz del documento. Incluye
 * tema claro/oscuro, colapso de la barra lateral y ajustes de accesibilidad
 * visual, auditiva, motriz, cognitiva y de neurodivergencia.
 *
 * `liveAnnouncement` y `visualToast` son avisos temporales de la sesión y no
 * forman parte de las preferencias guardadas.
 *
 * @param {{ children: React.ReactNode }} props Elementos descendientes que
 *   podrán consultar y actualizar las preferencias compartidas.
 * @returns {JSX.Element} El proveedor con la región de anuncios y las alertas.
 */
export function AccessibilityProvider({ children }) {
  const [prefs, setPrefs] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...defaultAccessibilityState, ...JSON.parse(saved) };
      }
    } catch (e) {
      // Fallback silencioso si localStorage no está disponible
    }
    return defaultAccessibilityState;
  });

  const [liveAnnouncement, setLiveAnnouncement] = useState('');
  const [visualToast, setVisualToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch (e) {
      // Ignorar errores de cuota
    }

    const root = document.documentElement;
    root.setAttribute('data-theme', prefs.theme);
    root.setAttribute('data-high-contrast', String(prefs.highContrast));
    root.setAttribute('data-text-spacing', String(prefs.textSpacing));
    root.setAttribute('data-screen-reader', String(prefs.screenReaderMode));
    root.setAttribute('data-visual-alerts', String(prefs.visualAlerts));
    root.setAttribute('data-enhanced-focus', String(prefs.enhancedFocus));
    root.setAttribute('data-large-targets', String(prefs.largeTargets));
    root.setAttribute('data-focus-reading', String(prefs.focusReading));
    root.setAttribute('data-dyslexia-font', String(prefs.dyslexiaFont));
    root.setAttribute('data-low-glare', String(prefs.lowGlare));
    root.setAttribute('data-reduce-motion', String(prefs.reduceMotion));
    root.style.fontSize = `${prefs.fontScale}%`;
  }, [prefs]);

  const updatePref = useCallback((key, value) => {
    setPrefs((prev) => ({ ...prev, [key]: value }));
  }, []);

  const togglePref = useCallback((key) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const toggleTheme = useCallback(() => {
    setPrefs((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  }, []);

  const toggleSidebar = useCallback(() => {
    setPrefs((prev) => ({
      ...prev,
      sidebarCollapsed: !prev.sidebarCollapsed,
    }));
  }, []);

  const resetAll = useCallback(() => {
    setPrefs(defaultAccessibilityState);
  }, []);

  const notify = useCallback(
    (message) => {
      if (prefs.screenReaderMode) {
        setLiveAnnouncement(message);
      }
      if (prefs.visualAlerts) {
        setVisualToast(message);
        setTimeout(() => setVisualToast(null), 3500);
      }
    },
    [prefs.screenReaderMode, prefs.visualAlerts]
  );

  return (
    <AccessibilityContext.Provider
      value={{
        prefs,
        updatePref,
        togglePref,
        toggleTheme,
        toggleSidebar,
        resetAll,
        notify,
      }}
    >
      {children}

      {/* Región ARIA Live para lectores de pantalla */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* Alerta visual en pantalla (Auditiva / WCAG) */}
      {visualToast && (
        <div
          role="alert"
          className="fixed bottom-5 right-5 z-50 ea-card px-4 py-3 border-2 border-marigold flex items-center gap-3 max-w-sm shadow-ea-lg"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-marigold shrink-0" />
          <p className="text-xs font-bold text-anthracite">{visualToast}</p>
        </div>
      )}
    </AccessibilityContext.Provider>
  );
}

/**
 * Devuelve el contexto de accesibilidad: `prefs`, `updatePref`, `togglePref`,
 * `toggleTheme`, `toggleSidebar`, `resetAll` y `notify`.
 *
 * Debe ejecutarse dentro de `AccessibilityProvider`; de lo contrario, lanza
 * un error para señalar el uso fuera del proveedor.
 *
 * @returns {{
 *   prefs: typeof defaultAccessibilityState,
 *   updatePref: (key: string, value: unknown) => void,
 *   togglePref: (key: string) => void,
 *   toggleTheme: () => void,
 *   toggleSidebar: () => void,
 *   resetAll: () => void,
 *   notify: (message: string) => void
 * }} Preferencias y acciones de accesibilidad disponibles en la aplicación.
 */
export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error('useAccessibility debe usarse dentro de AccessibilityProvider');
  }
  return ctx;
}
