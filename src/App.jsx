import React, { useState } from 'react';
import { AccessibilityProvider } from './context/AccessibilityContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './pages/Dashboard';
import Cursos from './pages/Cursos';
import AulaVirtual from './pages/AulaVirtual';
import Tareas from './pages/Tareas';
import Mensajes from './pages/Mensajes';
import Foros from './pages/Foros';
import Certificaciones from './pages/Certificaciones';
import Perfil from './pages/Perfil';
import Usuarios from './pages/Usuarios';
import Supervision from './pages/Supervision';

/**
 * Organiza la interfaz principal y la navegación entre módulos.
 *
 * La pestaña visible se mantiene en `activeTab`; `renderContent` selecciona la
 * página correspondiente sin cambiar la ruta del navegador. También conserva
 * el curso seleccionado, la búsqueda global y el estado del menú móvil.
 * La interfaz no usa IntersectionObserver: los efectos visibles dependen de
 * las clases CSS y Tailwind, no de observar la entrada de elementos al viewport.
 */
function AppShell() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');

  const handleSelectCourse = (course) => {
    setSelectedCourse(course);
    setActiveTab('aula');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard setActiveTab={setActiveTab} onSelectCourse={handleSelectCourse} />;
      case 'cursos':
        return <Cursos onSelectCourse={handleSelectCourse} globalSearch={globalSearch} />;
      case 'aula':
        return <AulaVirtual selectedCourse={selectedCourse} />;
      case 'tareas':
        return <Tareas />;
      case 'mensajes':
        return <Mensajes />;
      case 'foros':
        return <Foros />;
      case 'certificaciones':
        return <Certificaciones />;
      case 'perfil':
        return <Perfil />;
      case 'usuarios':
        return <Usuarios />;
      case 'supervision':
        return <Supervision />;
      default:
        return <Dashboard setActiveTab={setActiveTab} onSelectCourse={handleSelectCourse} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-smoke text-anthracite relative overflow-x-clip">
      {/* Orbes ambientales sutiles para profundidad Glassmorphism */}
      <div
        aria-hidden="true"
        className="ea-distraction pointer-events-none fixed -top-24 right-12 w-96 h-96 rounded-full bg-[#F19D21]/20 blur-3xl z-0"
      />
      <div
        aria-hidden="true"
        className="ea-distraction pointer-events-none fixed bottom-8 left-1/3 w-80 h-80 rounded-full bg-[#4E5B68]/15 blur-3xl z-0"
      />

      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenMenu={() => setMobileMenuOpen(true)}
          globalSearch={globalSearch}
          setGlobalSearch={setGlobalSearch}
        />
        <main className="flex-1 px-4 sm:px-6 py-6 max-w-7xl w-full mx-auto">
          {renderContent()}
        </main>
        <Footer setActiveTab={setActiveTab} />
      </div>
    </div>
  );
}

/**
 * Punto raíz de la interfaz React. El proveedor de accesibilidad envuelve
 * toda la aplicación para que sus páginas y componentes compartan preferencias.
 */
export default function App() {
  return (
    <AccessibilityProvider>
      <AppShell />
    </AccessibilityProvider>
  );
}
