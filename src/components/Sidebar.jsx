import React from 'react';
import {
  LayoutDashboard,
  BookOpen,
  MonitorPlay,
  ClipboardCheck,
  MessageSquare,
  MessagesSquare,
  Award,
  UserCircle,
  Users,
  BarChart3,
  Sparkles,
  X,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { currentUser } from '../data/mockData';
import { useAccessibility } from '../context/AccessibilityContext';

const navGroups = [
  {
    title: 'Aprendizaje',
    items: [
      { id: 'dashboard', label: 'Panel Principal', icon: LayoutDashboard },
      { id: 'cursos', label: 'Catálogo y Cursos', icon: BookOpen },
      { id: 'aula', label: 'Aula Virtual', icon: MonitorPlay },
      { id: 'tareas', label: 'Actividades', icon: ClipboardCheck },
      { id: 'certificaciones', label: 'Certificados', icon: Award },
    ],
  },
  {
    title: 'Comunidad',
    items: [
      { id: 'mensajes', label: 'Mensajes', icon: MessageSquare, badge: 1 },
      { id: 'foros', label: 'Foros', icon: MessagesSquare },
    ],
  },
  {
    title: 'Cuenta y Ajustes',
    items: [
      { id: 'perfil', label: 'Perfil y Accesibilidad', icon: UserCircle },
      { id: 'usuarios', label: 'Comunidad', icon: Users },
      { id: 'supervision', label: 'Analítica', icon: BarChart3 },
    ],
  },
];

/**
 * Muestra la navegación agrupada por módulos y el acceso a la membresía.
 * La vista activa se indica con `activeTab`; el Contexto de Accesibilidad
 * controla el colapso persistente y permite emitir avisos al usuario.
 *
 * @param {object} props Propiedades del componente.
 * @param {string} props.activeTab Identificador del módulo seleccionado.
 * @param {(tab: string) => void} props.setActiveTab Cambia el módulo visible.
 * @param {boolean} [props.isOpen=false] Indica si el menú móvil está abierto.
 * @param {() => void} [props.onClose] Cierra el menú móvil.
 */
export default function Sidebar({ activeTab, setActiveTab, isOpen = false, onClose = () => {} }) {
  const { prefs, toggleSidebar, notify } = useAccessibility();
  const collapsed = prefs.sidebarCollapsed;

  const handleNavClick = (id) => {
    setActiveTab(id);
    onClose();
  };

  const handleToggleCollapse = () => {
    toggleSidebar();
    notify(collapsed ? 'Panel lateral expandido' : 'Panel lateral contraído');
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-anthracite/60 backdrop-blur-xs z-30 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Navegación principal"
        className={`ea-sidebar fixed lg:sticky top-0 left-0 z-40 h-screen flex flex-col shrink-0 border-r border-white/10 transition-all duration-200 ease-out ${
          collapsed ? 'lg:w-20 w-68' : 'w-68'
        } ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div
          className={`px-4 py-5 flex items-center border-b border-white/10 ${
            collapsed ? 'lg:justify-center justify-between' : 'justify-between'
          }`}
        >
          <BrandLogo variant="dark" showTagline={!collapsed} compact={collapsed} />

          <button
            type="button"
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-white/75 hover:text-white hover:bg-white/10"
            aria-label="Cerrar menú lateral"
          >
            <X className="w-5 h-5" />
          </button>

          {!collapsed && (
            <button
              type="button"
              onClick={handleToggleCollapse}
              aria-expanded={!collapsed}
              aria-label="Contraer panel lateral"
              title="Contraer panel lateral"
              className="hidden lg:inline-flex p-2 rounded-xl text-white/75 hover:text-white hover:bg-white/10 transition"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          )}
        </div>

        {collapsed && (
          <div className="hidden lg:flex justify-center pt-3">
            <button
              type="button"
              onClick={handleToggleCollapse}
              aria-expanded={!collapsed}
              aria-label="Expandir panel lateral"
              title="Expandir panel lateral"
              className="p-2 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </button>
          </div>
        )}

        <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto" aria-label="Módulos de plataforma">
          {navGroups.map((group) => (
            <div key={group.title}>
              {!collapsed && (
                <p className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-white/45">
                  {group.title}
                </p>
              )}
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      aria-label={item.label}
                      aria-current={isActive ? 'page' : undefined}
                      title={collapsed ? item.label : undefined}
                      className={`ea-nav-item w-full flex items-center px-3.5 py-2.5 text-sm font-medium relative ${
                        collapsed ? 'lg:justify-center justify-between' : 'justify-between'
                      } ${isActive ? 'ea-nav-active' : ''}`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className={collapsed ? 'lg:hidden truncate' : 'truncate'}>
                          {item.label}
                        </span>
                      </span>
                      {item.badge && (
                        <span
                          className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                            collapsed ? 'lg:absolute lg:top-1 lg:right-1 lg:px-1.5 lg:text-[10px]' : ''
                          } ${
                            isActive
                              ? 'bg-[#222C35] text-[#F19D21]'
                              : 'bg-[#F19D21] text-[#222C35]'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {!collapsed && (
          <div className="p-4 border-t border-white/10 ea-distraction">
            <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
              <div className="flex items-center gap-2 text-[#F19D21] text-xs font-bold">
                <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{currentUser.membership}</span>
              </div>
              <p className="text-xs text-white/75 mt-1 leading-relaxed">
                Cursos gratuitos, rutas pro y certificados verificables.
              </p>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
