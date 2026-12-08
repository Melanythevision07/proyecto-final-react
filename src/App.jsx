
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
 * Componente encargado de organizar la estructura principal
 * y gestionar la navegación entre los módulos de la plataforma.
 */
function AppShell() {

  // Estados para controlar la navegación, el curso seleccionado,
  // el menú móvil y la búsqueda global.
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');

  // Al seleccionar un curso, almacena su información
  // y redirige al usuario al aula virtual.
  const handleSelectCourse = (course) => {
    setSelectedCourse(course);
    setActiveTab('aula');
  };

  /**
   * Determina qué módulo se muestra según la pestaña activa.
   * Los componentes reciben las props necesarias para
   * compartir información y gestionar la navegación.
   */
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

  // Estructura general de la interfaz mediante JSX.
  return (
    <div className="flex min-h-screen bg-smoke text-anthracite relative overflow-x-clip">

      {/* Elementos decorativos del fondo. */}
      <div
        aria-hidden="true"
        className="ea-distraction pointer-events-none fixed -top-24 right-12 w-96 h-96 rounded-full bg-[#F19D21]/20 blur-3xl z-0"
      />
      <div
        aria-hidden="true"
        className="ea-distraction pointer-events-none fixed bottom-8 left-1/3 w-80 h-80 rounded-full bg-[#4E5B68]/15 blur-3xl z-0"
      />

      {/* Navegación lateral de la plataforma. */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 relative z-10">

        {/* Encabezado con navegación, búsqueda y menú móvil. */}
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenMenu={() => setMobileMenuOpen(true)}
          globalSearch={globalSearch}
          setGlobalSearch={setGlobalSearch}
        />

        {/* Área principal donde se renderiza el módulo seleccionado. */}
        <main className="flex-1 px-4 sm:px-6 py-6 max-w-7xl w-full mx-auto">
          {renderContent()}
        </main>

        {/* Pie de página de la plataforma. */}
        <Footer setActiveTab={setActiveTab} />

      </div>
    </div>
  );
}

/**
 * Componente raíz de la aplicación.
 * AccessibilityProvider proporciona el contexto de accesibilidad
 * a los componentes contenidos dentro de él.
 */
export default function App() {
  return (
    <AccessibilityProvider>
      <AppShell />
    </AccessibilityProvider>
  );
}
