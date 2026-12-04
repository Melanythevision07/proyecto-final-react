/**
 * Perfil de demostración compartido por los módulos académicos.
 * Incluye identidad y rol (`id`, `name`, `email`, `avatar`), trayectoria y plan
 * (`track`, `membership`, `location`) e indicadores de aprendizaje
 * (`progress`, `streakDays`, `weeklyHours`).
 */
export const currentUser = {
  id: 'EA-2026-8412',
  name: 'Melany Alejandra Caicedo',
  role: 'Estudiante Pro',
  track: 'Ruta Multidisciplinaria en Producto Digital e IA',
  membership: 'Plan Educa Plus',
  location: 'Medellín, Colombia',
  email: 'melany.caicedo@educaacademic.com',
  avatar: 'MC',
  progress: 76,
  streakDays: 14,
  weeklyHours: 8.5,
};

/**
 * Catálogo de cursos. Cada registro contiene identificadores (`id`, `code`),
 * título y descripción, instructor y rol, avance y estado, modalidad y precio,
 * número de módulos completados y totales, duración, nivel, horario y categoría.
 */
export const coursesData = [
  {
    id: 'CRS-01',
    code: 'TEC-204',
    title: 'Arquitectura Cloud y APIs Escalables',
    instructor: 'Carlos Andrés Ramírez',
    instructorRole: 'Arquitecto de Software',
    progress: 85,
    status: 'En curso',
    accessType: 'De pago',
    price: '$59 USD',
    modules: 6,
    completedModules: 5,
    duration: '18 horas',
    level: 'Intermedio',
    schedule: 'En vivo • Lun y Mié 6:30 PM',
    category: 'Tecnología',
    description: 'Diseña servicios distribuidos con estándares modernos, contenedores y pruebas automatizadas.',
  },
  {
    id: 'CRS-02',
    code: 'DIS-108',
    title: 'Diseño de Productos Digitales y Sistemas UI',
    instructor: 'Laura Sofía Restrepo',
    instructorRole: 'Lead Product Designer',
    progress: 92,
    status: 'En curso',
    accessType: 'De pago',
    price: '$45 USD',
    modules: 5,
    completedModules: 5,
    duration: '14 horas',
    level: 'Intermedio',
    schedule: 'A tu ritmo • Acceso 24/7',
    category: 'Diseño y Creatividad',
    description: 'Construye interfaces accesibles, sistemas de diseño escalables y prototipos centrados en el usuario.',
  },
  {
    id: 'CRS-03',
    code: 'DAT-301',
    title: 'Analítica de Datos e Inteligencia Artificial Aplicada',
    instructor: 'Jorge Iván Gómez',
    instructorRole: 'Científico de Datos',
    progress: 45,
    status: 'En curso',
    accessType: 'Gratuito',
    price: 'Gratuito',
    modules: 4,
    completedModules: 2,
    duration: '12 horas',
    level: 'Inicial',
    schedule: 'En vivo • Viernes 6:00 PM',
    category: 'Ciencia de Datos',
    description: 'Explora modelos predictivos, visualización estratégica y automatización inteligente para cualquier industria.',
  },
  {
    id: 'CRS-04',
    code: 'IDI-112',
    title: 'Inglés Profesional para Entornos Globales',
    instructor: 'Diana Marcela Ortiz',
    instructorRole: 'Especialista en Comunicación',
    progress: 100,
    status: 'Aprobado',
    accessType: 'Gratuito',
    price: 'Gratuito',
    modules: 4,
    completedModules: 4,
    duration: '16 horas',
    level: 'Todos los niveles',
    schedule: 'A tu ritmo • Acceso 24/7',
    category: 'Idiomas',
    description: 'Domina presentaciones ejecutivas, negociación y comunicación efectiva en equipos internacionales.',
  },
  {
    id: 'CRS-05',
    code: 'NEG-215',
    title: 'Gestión Ágil de Proyectos y Estrategia de Negocio',
    instructor: 'Andrés Felipe Morales',
    instructorRole: 'Director de Producto',
    progress: 20,
    status: 'En curso',
    accessType: 'De pago',
    price: '$49 USD',
    modules: 5,
    completedModules: 1,
    duration: '15 horas',
    level: 'Intermedio',
    schedule: 'A tu ritmo • Acceso 24/7',
    category: 'Negocios',
    description: 'Alinea objetivos estratégicos, métricas de impacto y metodologías ágiles en organizaciones modernas.',
  },
];

/**
 * Lecciones agrupadas por identificador de curso (`CRS-01`, `CRS-02`, etc.).
 * Cada curso apunta a una lista de lecciones con `id`, `title`, `duration`,
 * `type` y `summary`. No todos los cursos del catálogo tienen lecciones aquí.
 */
export const courseLessonsMap = {
  'CRS-01': [
    { id: 1, title: '1. Principios de Arquitectura Limpia y Modularidad', duration: '45 min', type: 'Video', summary: 'Fundamentos para separar responsabilidades y mantener bases de código escalables.' },
    { id: 2, title: '2. Diseño de Contratos API REST y Validación de Esquemas', duration: '1h 20m', type: 'Taller', summary: 'Buenas prácticas de versionado, manejo de errores y documentación OpenAPI.' },
    { id: 3, title: '3. Persistencia Relacional, Índices y Migraciones', duration: '55 min', type: 'Video', summary: 'Modelado eficiente de datos y control de cambios en entornos productivos.' },
    { id: 4, title: '4. Contenerización y Orquestación de Servicios', duration: '1h 10m', type: 'Práctica', summary: 'Empaquetado reproducible de aplicaciones con entornos aislados.' },
    { id: 5, title: '5. Observabilidad, Seguridad y Despliegue Continuo', duration: '50 min', type: 'Evaluación', summary: 'Métricas clave, autenticación JWT y pipelines de entrega automática.' },
  ],
  'CRS-02': [
    { id: 1, title: '1. Fundamentos de Jerarquía Visual y Tipografía Digital', duration: '40 min', type: 'Video', summary: 'Escalas tipográficas, ritmo vertical y legibilidad en pantallas.' },
    { id: 2, title: '2. Arquitectura de Tokens de Color y Contraste WCAG', duration: '50 min', type: 'Taller', summary: 'Cómo construir sistemas cromáticos accesibles y consistentes.' },
    { id: 3, title: '3. Componentes Reutilizables y Estados Interactivos', duration: '1h 05m', type: 'Práctica', summary: 'Diseño de botones, tarjetas, modales y formularios escalables.' },
    { id: 4, title: '4. Pruebas de Usabilidad y Microinteracciones', duration: '45 min', type: 'Evaluación', summary: 'Validación con usuarios reales y refinamiento de flujos.' },
  ],
};

/**
 * Actividades académicas. Cada elemento incluye `id`, `title`, `course`,
 * `dueDate`, `status`, `priority` y `score`; la nota puede ser `null` mientras
 * no se haya calificado.
 */
export const tasksData = [
  {
    id: 'ACT-101',
    title: 'Proyecto: Diseño de API REST con Documentación OpenAPI',
    course: 'Arquitectura Cloud y APIs Escalables',
    dueDate: '2026-12-06',
    status: 'Pendiente',
    priority: 'Alta',
    score: null,
  },
  {
    id: 'ACT-102',
    title: 'Sistema de Componentes y Guía de Estilo UI',
    course: 'Diseño de Productos Digitales y Sistemas UI',
    dueDate: '2026-12-02',
    status: 'Entregado',
    priority: 'Media',
    score: '98/100',
  },
  {
    id: 'ACT-103',
    title: 'Caso Práctico: Clasificación y Análisis Exploratorio de Datos',
    course: 'Analítica de Datos e Inteligencia Artificial Aplicada',
    dueDate: '2026-12-09',
    status: 'En progreso',
    priority: 'Alta',
    score: null,
  },
  {
    id: 'ACT-104',
    title: 'Presentación Ejecutiva en Inglés: Pitch de Producto',
    course: 'Inglés Profesional para Entornos Globales',
    dueDate: '2026-11-25',
    status: 'Calificado',
    priority: 'Baja',
    score: '100/100',
  },
];

/**
 * Mensajes de demostración. Cada registro contiene `id`, `sender`, `role`,
 * `subject`, `preview`, `time`, `unread` y `body`.
 */
export const messagesData = [
  {
    id: 'MSG-01',
    sender: 'Carlos Andrés Ramírez',
    role: 'Mentor • Tecnología',
    subject: 'Retroalimentación sobre tu arquitectura de API',
    preview: 'Excelente estructura modular y manejo de respuestas HTTP en tu último proyecto...',
    time: '10:30 AM',
    unread: true,
    body: 'Hola Melany,\n\nRevisé tu entrega de esta semana. La separación de capas y la validación de esquemas están muy bien logradas. Para el siguiente módulo, te recomiendo agregar pruebas de integración automatizadas.\n\nUn saludo,\nCarlos Ramírez — Mentor en Educa Academic',
  },
  {
    id: 'MSG-02',
    sender: 'Equipo Educa Academic',
    role: 'Soporte y Comunidad',
    subject: 'Nuevos cursos gratuitos disponibles en diciembre',
    preview: 'Ya puedes explorar las nuevas rutas de Diseño Editorial, Finanzas Personales y Datos...',
    time: 'Ayer',
    unread: false,
    body: 'Hola Melany,\n\nHemos habilitado 6 nuevos cursos abiertos en áreas de negocios, creatividad y analítica de datos. Como miembro de Educa Academic puedes inscribirte directamente desde el catálogo.\n\nEquipo Educa Academic.',
  },
  {
    id: 'MSG-03',
    sender: 'Cristian Arce',
    role: 'Estudiante • Grupo de Estudio',
    subject: 'Notas compartidas de la sesión en vivo',
    preview: 'Te comparto el resumen visual y los diagramas de la clase de ayer para repasar...',
    time: '27 Nov',
    unread: false,
    body: 'Hola Melany, te envié el resumen de la sesión en vivo con los ejemplos de diseño de sistemas y las referencias recomendadas por el mentor.',
  },
];

/**
 * Temas de los foros. Cada elemento agrupa `id`, `title`, `course`, `author`,
 * número de `replies`, `lastActivity`, `status`, `category` y `description`.
 */
export const forumsData = [
  {
    id: 'FRM-01',
    title: 'Debate: ¿Cuándo elegir arquitectura modular vs. microservicios?',
    course: 'Arquitectura Cloud y APIs Escalables',
    author: 'Carlos Andrés Ramírez',
    replies: 24,
    lastActivity: 'Hace 25 min',
    status: 'Abierto',
    category: 'Tecnología',
    description: 'Comparte tu criterio sobre costos operativos, velocidad de equipo y escalabilidad en proyectos reales.',
  },
  {
    id: 'FRM-02',
    title: 'Crítica constructiva: Portfolios y sistemas de diseño 2026',
    course: 'Diseño de Productos Digitales y Sistemas UI',
    author: 'Laura Sofía Restrepo',
    replies: 18,
    lastActivity: 'Hace 2 horas',
    status: 'Abierto',
    category: 'Diseño y Creatividad',
    description: 'Espacio abierto para recibir retroalimentación de mentores y colegas sobre tus interfaces y casos de estudio.',
  },
  {
    id: 'FRM-03',
    title: 'Comunidad Multidisciplinaria: Conecta con estudiantes de otras áreas',
    course: 'Comunidad Educa Academic',
    author: 'Melany Alejandra Caicedo',
    replies: 31,
    lastActivity: 'Ayer',
    status: 'Destacado',
    category: 'Comunidad',
    description: 'Presenta tus intereses, busca compañeros para proyectos interdisciplinarios y comparte recursos útiles.',
  },
];

/**
 * Credenciales académicas. Cada certificado incluye `id`, `title`, `category`,
 * `issueDate`, duración acreditada en `hours`, `status` y código verificable
 * en `code`.
 */
export const certificationsData = [
  {
    id: 'CERT-2026-8841',
    title: 'Inglés Profesional para Entornos Globales',
    category: 'Idiomas',
    issueDate: '2026-10-15',
    hours: 16,
    status: 'Disponible',
    code: 'EA-IDI-992831',
  },
  {
    id: 'CERT-2026-7712',
    title: 'Fundamentos de Analítica Estratégica de Datos',
    category: 'Ciencia de Datos',
    issueDate: '2026-11-28',
    hours: 24,
    status: 'Disponible',
    code: 'EA-DAT-441092',
  },
  {
    id: 'CERT-2026-9015',
    title: 'Arquitectura Cloud y APIs Escalables',
    category: 'Tecnología',
    issueDate: 'En curso (85% completado)',
    hours: 18,
    status: 'En progreso',
    code: 'PENDIENTE-EVALUACION',
  },
];

/**
 * Personas del directorio comunitario. Cada elemento contiene `id`, `name`,
 * `handle`, `role`, `area`, `status` y promedio académico `avg`, que puede ser
 * `null` para perfiles de mentoría.
 */
export const usersListData = [
  { id: 'U-01', name: 'Melany Alejandra Caicedo', handle: '@melany.caicedo', role: 'Estudiante Pro', area: 'Tecnología y Diseño', status: 'Activo', avg: 4.8 },
  { id: 'U-02', name: 'Cristian Arce', handle: '@cristian.arce', role: 'Estudiante', area: 'Tecnología', status: 'Activo', avg: 4.6 },
  { id: 'U-03', name: 'Deiner Fernández', handle: '@deiner.f', role: 'Estudiante', area: 'Ciencia de Datos', status: 'Activo', avg: 4.5 },
  { id: 'U-04', name: 'Carlos Andrés Ramírez', handle: '@cramirez', role: 'Mentor', area: 'Tecnología', status: 'Activo', avg: null },
  { id: 'U-05', name: 'Laura Sofía Restrepo', handle: '@lrestrepo', role: 'Mentora', area: 'Diseño y Creatividad', status: 'Activo', avg: null },
  { id: 'U-06', name: 'Andrés Felipe Morales', handle: '@afmorales', role: 'Mentor', area: 'Negocios', status: 'Activo', avg: null },
];

/**
 * Avisos del encabezado. Cada elemento contiene `id`, `title`, `detail`, `time`,
 * indicador `unread` y `targetTab`, que señala el módulo relacionado.
 */
export const notificationsData = [
  {
    id: 'NOTIF-01',
    title: 'Nueva retroalimentación disponible',
    detail: 'Carlos Andrés Ramírez comentó tu entrega de API REST.',
    time: 'Hace 20 min',
    unread: true,
    targetTab: 'mensajes',
  },
  {
    id: 'NOTIF-02',
    title: 'Actividad próxima a vencer',
    detail: 'Proyecto OpenAPI vence el 6 de diciembre.',
    time: 'Hace 2 horas',
    unread: true,
    targetTab: 'tareas',
  },
  {
    id: 'NOTIF-03',
    title: 'Nuevo certificado emitido',
    detail: 'Ya puedes descargar tu certificado de Analítica Estratégica.',
    time: 'Ayer',
    unread: false,
    targetTab: 'certificaciones',
  },
];
