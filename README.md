# Educa Academic

Educa Academic es una interfaz de plataforma educativa digital para explorar cursos, seguir clases y actividades, comunicarse con la comunidad y consultar credenciales académicas. El proyecto presenta diez módulos dentro de una misma aplicación React. Sus registros son datos de demostración locales: no hay una API ni un servicio de persistencia académica conectado.

## Tecnologías

- **React 18** para construir la interfaz mediante componentes y estado.
- **Vite 5** como servidor de desarrollo y herramienta de compilación.
- **Tailwind CSS 3** para las utilidades de diseño y los puntos de quiebre responsivos.
- **CSS** en `src/index.css` para la paleta, los componentes visuales, los temas y algunos ajustes de accesibilidad.
- **Lucide React** para los iconos.
- **PostCSS y Autoprefixer** para procesar los estilos.

## Instalación y ejecución

Se requiere una versión de Node.js compatible con Vite 5 y npm.

```bash
npm install
npm run dev
```

Vite muestra en la terminal la dirección local donde se puede abrir la aplicación. Otros comandos disponibles:

```bash
npm run build
npm run preview
```

`build` genera la versión de producción y `preview` permite revisarla localmente.

## Estructura del proyecto

```text
.
├── index.html                    # Documento HTML y elemento raíz de React
├── package.json                  # Dependencias y comandos npm
├── vite.config.js                # Configuración de Vite y plugin de React
├── tailwind.config.js             # Archivos escaneados, fuentes, colores y sombras
├── postcss.config.js              # Procesamiento CSS
├── README.md                      # Esta guía
├── assets/
│   └── screenshots/               # Capturas de referencia de módulos
├── educa_tactile_academic/
│   └── DESIGN.md                  # Documento de diseño de referencia
├── pages/                         # Páginas HTML de referencia existentes
└── src/
    ├── main.jsx                   # Montaje de React en #root
    ├── App.jsx                    # Proveedor global, navegación y composición
    ├── index.css                  # Estilos globales y temas
    ├── context/
    │   └── AccessibilityContext.jsx # Preferencias globales y avisos accesibles
    ├── components/
    │   ├── AccessibilitySettings.jsx # Panel de preferencias de accesibilidad
    │   ├── BrandLogo.jsx           # Marca Educa Academic
    │   ├── Footer.jsx              # Pie de página y enlaces entre módulos
    │   ├── Header.jsx              # Título, búsqueda, tema y notificaciones
    │   └── Sidebar.jsx             # Navegación principal
    ├── data/
    │   └── mockData.js             # Perfil y datos de demostración compartidos
    └── pages/
        ├── AulaVirtual.jsx
        ├── Certificaciones.jsx
        ├── Cursos.jsx
        ├── Dashboard.jsx
        ├── Foros.jsx
        ├── Mensajes.jsx
        ├── Perfil.jsx
        ├── Supervision.jsx
        ├── Tareas.jsx
        └── Usuarios.jsx
```

## Navegación y datos

`main.jsx` crea la raíz de React en `#root` y renderiza `App` dentro de `React.StrictMode`. `App` coloca toda la interfaz dentro de `AccessibilityProvider`. En `AppShell`, el estado `activeTab` selecciona la vista mediante `renderContent`; el cambio de módulo se hace en memoria y no modifica la URL. El curso elegido, el estado del menú móvil y el texto de búsqueda también se comparten desde esta composición.

Los componentes consultan `src/data/mockData.js` para presentar información de ejemplo. Algunas interacciones, como filtrar, marcar mensajes leídos, registrar una entrega o crear un debate, solo actualizan el estado de React durante la sesión; no se guardan en un servidor. Las preferencias de accesibilidad son la excepción: se guardan localmente en el navegador.

## Módulos

1. **Panel principal (`Dashboard`)**: indicadores de avance, cursos en progreso y próximas actividades.
2. **Catálogo y cursos (`Cursos`)**: cursos filtrables por estado, modalidad, categoría y búsqueda.
3. **Aula virtual (`AulaVirtual`)**: lecciones, avance, recursos, opciones de transcripción y acceso informativo a sesiones en vivo.
4. **Actividades (`Tareas`)**: cronograma filtrable y formulario de demostración para registrar entregas.
5. **Mensajes (`Mensajes`)**: bandeja de entrada, lectura de mensajes y composición de respuestas de demostración.
6. **Foros (`Foros`)**: debates, respuestas y creación de nuevos temas de demostración.
7. **Certificados (`Certificaciones`)**: listado de credenciales, estado y vista previa del certificado.
8. **Perfil y accesibilidad (`Perfil`)**: datos de cuenta de ejemplo y configuración global de apariencia y accesibilidad.
9. **Comunidad y mentores (`Usuarios`)**: directorio filtrable por rol, nombre o área.
10. **Analítica académica (`Supervision`)**: indicadores y registro de hitos académicos de ejemplo.

## Sistema de diseño

La identidad visual utiliza una paleta definida mediante variables CSS en `src/index.css`, expuesta también como colores de Tailwind:

| Color | Valor claro | Uso habitual |
| --- | --- | --- |
| Blanco humo | `#E7F2FB` | Fondo principal y superficies suaves |
| Plata | `#B9BDC3` | Bordes, divisores y elementos secundarios |
| Cempasúchil | `#F19D21` | Acentos, controles activos y llamadas a la acción |
| Gris oscuro | `#4E5B68` | Navegación y texto secundario |
| Antracita | `#222C35` | Texto principal y elementos estructurales |

El modo oscuro reutiliza los mismos tonos con valores de fondo y texto adaptados para conservar legibilidad. Las familias tipográficas principales son Nunito y Varela Round; JetBrains Mono se reserva para códigos y contenido monoespaciado.

El **glassmorfismo** se aplica con fondos parcialmente transparentes, desenfoque de fondo, bordes suaves y sombras. Las clases reutilizables `.ea-card`, `.ea-glass-header`, `.ea-sidebar`, `.ea-btn-primary` y `.ea-btn-secondary` están definidas en `src/index.css`. El encabezado y las tarjetas usan superficies translúcidas; el menú lateral usa un fondo oscuro translúcido. Las utilidades de Tailwind completan el espaciado y el diseño adaptable.

## Accesibilidad

El Contexto de Accesibilidad centraliza el tema, el colapso de la barra lateral, las preferencias y los avisos. Las preferencias se leen y escriben en `localStorage` con la clave `educa_academic_preferences_v1`. Al actualizarlas, el proveedor refleja los valores pertinentes en atributos `data-*` de `<html>` y en el tamaño global de fuente.

El panel agrupa controles relacionados con:

- **Apariencia y visión**: tema claro/oscuro, alto contraste, escala de fuente, espaciado de texto y anuncios para lectores de pantalla.
- **Accesibilidad auditiva**: subtítulos y transcripción mostrados en el Aula Virtual, y alertas visuales.
- **Accesibilidad motriz**: indicadores de foco reforzados, áreas de interacción ampliadas, preferencia para desactivar temporizadores y opción de evitar arrastrar y soltar.
- **Accesibilidad cognitiva y neurodivergencia**: lectura enfocada, tipografía alternativa, fondos de bajo deslumbramiento y reducción de movimiento.

El Contexto ofrece una región ARIA Live para anuncios cuando se activa el modo de lector de pantalla y avisos visuales cuando están habilitados. Algunas opciones afectan estilos globales; otras se reflejan en la interfaz del Aula Virtual o quedan disponibles como preferencias de demostración. Las interacciones que requieren funciones que el proyecto no implementa, como temporizadores de evaluaciones o ejercicios de arrastrar y soltar, no se incorporan por este panel.

Estas ayudas son funciones de interfaz inspiradas en criterios de **WCAG 2.1 AA**; su presencia no constituye una certificación de conformidad ni sustituye una auditoría completa con tecnologías de asistencia.

## Animaciones y observación de elementos

La aplicación no registra `IntersectionObserver` ni utiliza un observador para activar animaciones al entrar elementos en pantalla. Los cambios visuales existentes se basan en transiciones CSS y clases de Tailwind; la preferencia de reducción de movimiento limita duraciones y desplazamiento suave mediante CSS.
