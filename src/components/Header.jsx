import React, { useState } from 'react';
import { Bell, Search, Menu, CheckCheck, X, Sun, Moon, Accessibility } from 'lucide-react';
import { currentUser, notificationsData } from '../data/mockData';
import { useAccessibility } from '../context/AccessibilityContext';

/**
 * Presenta el título de la sección, búsqueda, accesos de tema y perfil y
 * el panel de notificaciones. Administra localmente la apertura del panel y
 * el estado leído/no leído; comparte tema y avisos mediante el contexto.
 *
 * @param {object} props Propiedades recibidas desde la aplicación.
 * @param {string} props.activeTab Módulo que determina el título mostrado.
 * @param {(tab: string) => void} props.setActiveTab Cambia el módulo activo.
 * @param {() => void} [props.onOpenMenu] Abre la navegación en móvil.
 * @param {string} [props.globalSearch=''] Texto de búsqueda compartido.
 * @param {(value: string) => void} [props.setGlobalSearch] Actualiza la búsqueda.
 */
export default function Header({
  activeTab,
  setActiveTab,
  onOpenMenu = () => {},
  globalSearch = '',
  setGlobalSearch = () => {},
}) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState(notificationsData);
  const { prefs, toggleTheme, notify } = useAccessibility();

  const titles = {
    dashboard: { title: 'Panel de Aprendizaje', subtitle: currentUser.track },
    cursos: { title: 'Catálogo de Formación', subtitle: 'Cursos gratuitos y programas especializados' },
    aula: { title: 'Aula Virtual', subtitle: 'Lecciones en video, prácticas y recursos' },
    tareas: { title: 'Actividades y Proyectos', subtitle: 'Seguimiento de entregas y calificaciones' },
    mensajes: { title: 'Mensajes', subtitle: 'Comunicación directa con mentores y comunidad' },
    foros: { title: 'Foros de Comunidad', subtitle: 'Debates multidisciplinarios y retroalimentación' },
    certificaciones: { title: 'Certificados Digitales', subtitle: 'Credenciales verificables de Educa Academic' },
    perfil: { title: 'Perfil y Accesibilidad', subtitle: 'Cuenta, tema visual y preferencias WCAG 2.1 AA' },
    usuarios: { title: 'Comunidad y Mentores', subtitle: 'Directorio de estudiantes y especialistas' },
    supervision: { title: 'Analítica Académica', subtitle: 'Indicadores de avance, retención y desempeño' },
  };

  const currentMeta = titles[activeTab] || {
    title: 'Educa Academic',
    subtitle: 'Plataforma de Educación Digital',
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleNotificationClick = (notif) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notif.id ? { ...n, unread: false } : n))
    );
    setNotifOpen(false);
    if (notif.targetTab) {
      setActiveTab(notif.targetTab);
    }
  };

  const handleThemeToggle = () => {
    const next = prefs.theme === 'light' ? 'oscuro' : 'claro';
    toggleTheme();
    notify(`Tema cambiado a modo ${next}`);
  };

  return (
    <header className="ea-glass-header px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4 sticky top-0 z-20">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMenu}
          className="lg:hidden p-2 rounded-full border border-silver/70 text-anthracite hover:bg-smoke transition"
          aria-label="Abrir navegación"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="min-w-0">
          <h2 className="text-lg sm:text-xl font-extrabold text-anthracite truncate">
            {currentMeta.title}
          </h2>
          <p className="text-xs text-slate-nav truncate">{currentMeta.subtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <div className="hidden md:flex items-center bg-surface/60 px-3.5 py-2 rounded-full border border-silver/70 focus-within:border-marigold transition">
          <Search className="w-4 h-4 text-slate-nav mr-2 shrink-0" aria-hidden="true" />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => {
              setGlobalSearch(e.target.value);
              if (activeTab !== 'cursos' && e.target.value.trim().length > 0) {
                setActiveTab('cursos');
              }
            }}
            aria-label="Buscar cursos o áreas"
            placeholder="Buscar cursos o áreas..."
            className="bg-transparent text-sm text-anthracite w-40 lg:w-52 border-none focus:ring-0 focus:shadow-none p-0"
          />
          {globalSearch && (
            <button
              type="button"
              onClick={() => setGlobalSearch('')}
              className="text-slate-nav hover:text-anthracite ml-1"
              aria-label="Limpiar búsqueda"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={handleThemeToggle}
          className="p-2.5 text-slate-nav hover:text-anthracite hover:bg-smoke/70 rounded-full border border-transparent hover:border-silver/60 transition"
          aria-label={prefs.theme === 'light' ? 'Activar modo oscuro' : 'Activar modo claro'}
          title={prefs.theme === 'light' ? 'Modo oscuro' : 'Modo claro'}
        >
          {prefs.theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-marigold" />}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('perfil')}
          className="p-2.5 text-slate-nav hover:text-anthracite hover:bg-smoke/70 rounded-full border border-transparent hover:border-silver/60 transition"
          aria-label="Abrir configuración de accesibilidad"
          title="Accesibilidad WCAG"
        >
          <Accessibility className="w-4 h-4" />
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            className="relative p-2.5 text-slate-nav hover:text-anthracite hover:bg-smoke/70 rounded-full border border-transparent hover:border-silver/60 transition"
            title="Notificaciones"
            aria-label="Notificaciones"
            aria-expanded={notifOpen}
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 bg-[#F19D21] text-[#222C35] text-[10px] font-extrabold rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 ea-card overflow-hidden z-30">
              <div className="px-4 py-3 border-b border-silver/60 flex items-center justify-between bg-smoke/40">
                <span className="text-sm font-bold text-anthracite">Notificaciones</span>
                <button
                  type="button"
                  onClick={markAllRead}
                  className="text-xs font-semibold text-slate-nav hover:text-anthracite flex items-center gap-1"
                >
                  <CheckCheck className="w-3.5 h-3.5" /> Marcar leídas
                </button>
              </div>
              <div className="divide-y divide-silver/40 max-h-72 overflow-y-auto">
                {notifications.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => handleNotificationClick(n)}
                    className={`w-full text-left px-4 py-3 hover:bg-smoke/60 transition flex items-start gap-3 ${
                      n.unread ? 'bg-smoke/35' : ''
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                        n.unread ? 'bg-marigold' : 'bg-silver'
                      }`}
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-anthracite">{n.title}</p>
                      <p className="text-xs text-slate-nav mt-0.5 line-clamp-2">{n.detail}</p>
                      <span className="text-[11px] text-slate-nav/80 mt-1 inline-block">{n.time}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setActiveTab('perfil')}
          className="flex items-center gap-2.5 pl-2.5 sm:pl-3 border-l border-silver/70 text-left hover:opacity-90 transition"
          aria-label="Ir a perfil y configuraciones"
        >
          <div className="w-9 h-9 rounded-full bg-[#222C35] text-[#F19D21] font-extrabold flex items-center justify-center text-sm shadow-ea-sm">
            {currentUser.avatar}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-bold text-anthracite leading-tight">{currentUser.name}</p>
            <p className="text-xs text-slate-nav font-medium">{currentUser.role}</p>
          </div>
        </button>
      </div>
    </header>
  );
}
