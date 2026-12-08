
/*
=========================================================
1. IMPORTACIONES
=========================================================

Importar significa traer funcionalidades, componentes o
recursos de otros archivos para poder utilizarlos aquí.
*/

// Importamos React y el hook useState.
// useState permite almacenar información que puede cambiar
// durante el uso de la aplicación.
import React, { useState } from 'react';

// Importamos el proveedor de accesibilidad.
// Permite compartir preferencias de accesibilidad entre
// diferentes componentes de la aplicación.
import { AccessibilityProvider } from './context/AccessibilityContext';

// Importamos los componentes que forman la estructura
// general de la interfaz.
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Footer from './components/Footer';

// Importamos las páginas o módulos funcionales.
// Cada uno representa una sección diferente de la plataforma.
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


/*
=========================================================
2. COMPONENTE AppShell
=========================================================

Un componente es una pieza reutilizable de la interfaz.

AppShell es el componente que organiza la estructura
principal de la plataforma y controla su navegación.

No es una página individual: es el contenedor que organiza
las diferentes páginas.
*/

function AppShell() {

  /*
  -------------------------------------------------------
  3. ESTADOS (useState)
  -------------------------------------------------------

  useState permite guardar información que puede cambiar.

  Su estructura es:

  const [valor, funcionParaActualizar] = useState(valorInicial);

  Cuando actualizamos el estado mediante su función,
  React programa una nueva renderización del componente.
  */

  // Guarda cuál pestaña o módulo está seleccionado.
  // Inicialmente muestra el dashboard.
  const [activeTab, setActiveTab] = useState('dashboard');

  // Guarda la información del curso seleccionado.
  // null significa que inicialmente no hay ningún curso elegido.
  const [selectedCourse, setSelectedCourse] = useState(null);

  // Controla si el menú lateral móvil está abierto o cerrado.
  // false significa que inicialmente está cerrado.
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Guarda el texto que escribe el usuario en la búsqueda global.
  // Comienza como una cadena de texto vacía.
  const [globalSearch, setGlobalSearch] = useState('');


  /*
  =======================================================
  4. FUNCIÓN handleSelectCourse
  =======================================================

  Esta función se ejecuta cuando el usuario selecciona
  un curso.

  Recibe un parámetro llamado course, que representa
  la información del curso seleccionado.
  */

  const handleSelectCourse = (course) => {

    // Guarda el curso seleccionado en el estado.
    setSelectedCourse(course);

    // Cambia la pestaña activa a 'aula'.
    // Esto hace que la aplicación muestre el aula virtual.
    setActiveTab('aula');
  };


  /*
  =======================================================
  5. FUNCIÓN renderContent
  =======================================================

  Esta función determina qué página debe mostrarse
  dependiendo del valor de activeTab.

  switch permite evaluar un valor y ejecutar un caso
  dependiendo de su contenido.

  Importante: esta función no renderiza toda la aplicación.
  Devuelve el componente correspondiente a la pestaña activa.
  */

  const renderContent = () => {

    // Evaluamos el valor actual de activeTab.
    switch (activeTab) {

      // Si activeTab es 'dashboard',
      // mostramos la página principal.
      case 'dashboard':
        return (
          <Dashboard
            setActiveTab={setActiveTab}
            onSelectCourse={handleSelectCourse}
          />
        );

      // Si activeTab es 'cursos',
      // mostramos el módulo de cursos.
      case 'cursos':
        return (
          <Cursos
            onSelectCourse={handleSelectCourse}
            globalSearch={globalSearch}
          />
        );

      // Si activeTab es 'aula',
      // mostramos el aula virtual.
      // También enviamos el curso que fue seleccionado.
      case 'aula':
        return (
          <AulaVirtual selectedCourse={selectedCourse} />
        );

      // Cada uno de estos casos muestra su respectivo módulo.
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

      // default funciona como alternativa.
      // Si activeTab no coincide con ningún caso,
      // muestra nuevamente el Dashboard.
      default:
        return (
          <Dashboard
            setActiveTab={setActiveTab}
            onSelectCourse={handleSelectCourse}
          />
        );
    }
  };


  /*
  =======================================================
  6. ESTRUCTURA VISUAL (JSX)
  =======================================================

  return indica qué interfaz debe devolver el componente.

  JSX permite escribir una estructura similar a HTML
  dentro de JavaScript.

  Aquí se organiza la estructura general de la plataforma.
  */

  return (

    // Contenedor principal de la aplicación.
    // Las clases corresponden a Tailwind CSS y estilos propios.
    <div className="flex min-h-screen bg-smoke text-anthracite relative overflow-x-clip">

      {/* Elemento decorativo de fondo.
          aria-hidden indica que los lectores de pantalla
          deben ignorarlo porque no aporta información.
          pointer-events-none evita que interfiera con clics. */}
      <div
        aria-hidden="true"
        className="ea-distraction pointer-events-none fixed -top-24 right-12 w-96 h-96 rounded-full bg-[#F19D21]/20 blur-3xl z-0"
      />

      {/* Segundo elemento decorativo del fondo. */}
      <div
        aria-hidden="true"
        className="ea-distraction pointer-events-none fixed bottom-8 left-1/3 w-80 h-80 rounded-full bg-[#4E5B68]/15 blur-3xl z-0"
      />


      {/* BARRA LATERAL

          Le enviamos información mediante props:

          activeTab: pestaña seleccionada.
          setActiveTab: función para cambiar de pestaña.
          isOpen: indica si el menú móvil está abierto.
          onClose: función para cerrar el menú. */}

      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />


      {/* CONTENEDOR DEL CONTENIDO PRINCIPAL */}

      <div className="flex-1 flex flex-col min-w-0 relative z-10">


        {/* HEADER

            Recibe la pestaña activa, funciones para navegar,
            abrir el menú móvil y gestionar la búsqueda global. */}

        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenMenu={() => setMobileMenuOpen(true)}
          globalSearch={globalSearch}
          setGlobalSearch={setGlobalSearch}
        />


        {/* MAIN

            Es el área principal de contenido de la página.

            Aquí se muestra dinámicamente el módulo seleccionado
            mediante la ejecución de renderContent(). */}

        <main className="flex-1 px-4 sm:px-6 py-6 max-w-7xl w-full mx-auto">

          {renderContent()}

        </main>


        {/* FOOTER

            Recibe la función que permite cambiar de pestaña. */}

        <Footer setActiveTab={setActiveTab} />

      </div>
    </div>
  );
}


/*
=========================================================
7. COMPONENTE PRINCIPAL App
=========================================================

export default permite que este componente pueda importarse
desde otros archivos.

En este proyecto, main.jsx importa App y lo utiliza
como punto de entrada de la interfaz.
*/

export default function App() {

  return (

    /*
    AccessibilityProvider es un proveedor de contexto.

    Envuelve toda la aplicación para compartir información
    y preferencias de accesibilidad con los componentes
    que necesiten acceder a ellas.

    AppShell queda dentro de ese contexto.
    */

    <AccessibilityProvider>

      {/* Aquí se encuentra la estructura principal
          y la navegación de la plataforma. */}
      <AppShell />

    </AccessibilityProvider>
  );
}
