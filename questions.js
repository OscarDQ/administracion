// Banco combinado de preguntas (164 reactivos únicos)
// Sin etiquetas ni referencias a exámenes específicos.

const QUESTIONS = [
  // === CONCEPTO FUNDAMENTAL (EVOCACIÓN ACTIVA) ===
  {
    id: "q001",
    type: "recall",
    q: "Escribe el concepto de Administración que se definió y analizó en clase.",
    answer:
      "Ciencia social, disciplina y técnica que aplica el proceso administrativo (planear, organizar, dirigir, controlar), optimizando el capital humano y los recursos materiales, técnicos y financieros, a través del esfuerzo coordinado del grupo social, para lograr con eficiencia y eficacia un fin común.",
    chunks: [
      { label: "Ciencia social, disciplina y técnica", keywords: ["ciencia social", "disciplina", "técnica", "tecnica"] },
      { label: "Proceso administrativo (4 fases)", keywords: ["proceso administrativo", "planear", "organizar", "dirigir", "controlar"] },
      { label: "Capital humano", keywords: ["capital humano"] },
      { label: "Recursos materiales, técnicos y financieros", keywords: ["materiales", "técnicos", "tecnicos", "financieros"] },
      { label: "Esfuerzo coordinado del grupo social", keywords: ["esfuerzo coordinado", "grupo social"] },
      { label: "Eficiencia y eficacia", keywords: ["eficiencia", "eficacia"] },
      { label: "Fin común", keywords: ["fin común", "fin comun"] }
    ],
    cue: "Recuerda el orden lógico: qué es (ciencia social, disciplina, técnica) -> qué aplica (4 fases) -> qué optimiza (capital humano + 3 recursos) -> cómo (esfuerzo coordinado del grupo social) -> criterio (eficiencia y eficacia) -> propósito (fin común)."
  },

  // === AUTORES Y ENFOQUES ===
  {
    id: "q002",
    type: "mcq",
    q: "Frederick Winslow Taylor es considerado el principal representante de:",
    options: ["Administración científica", "Administración general", "Enfoque neoclásico", "Enfoque estructuralista"],
    correct: 0,
    cue: "Taylor fundó la Administración científica enfocada en métodos de trabajo, tiempos y eficiencia operativa."
  },
  {
    id: "q003",
    type: "mcq",
    q: "Henry Gantt, reconocido por sus aportaciones a la planeación y programación del trabajo, pertenece a:",
    options: ["Administración científica", "Administración general", "Enfoque sistémico", "Enfoque de calidad"],
    correct: 0,
    cue: "Gantt fue colaborador de Taylor y pertenece a la Administración científica."
  },
  {
    id: "q004",
    type: "mcq",
    q: "Frank y Lillian Gilbreth, quienes estudiaron los movimientos necesarios para realizar una actividad laboral, son representantes de:",
    options: ["Administración científica", "Escuela humanista", "Administración general", "Enfoque de calidad total"],
    correct: 0,
    cue: "Su estudio de movimientos (Therbligs) buscaba eliminar desperdicios de esfuerzo dentro de la Administración científica."
  },
  {
    id: "q005",
    type: "mcq",
    q: "Henri Fayol, quien desarrolló los principios generales de la administración y las funciones administrativas, pertenece a:",
    options: ["Administración general", "Administración científica", "Enfoque neoclásico", "Enfoque estructuralista"],
    correct: 0,
    cue: "A diferencia de Taylor (taller), Fayol analizó la estructura directiva completa en la Administración general."
  },
  {
    id: "q006",
    type: "mcq",
    q: "Max Weber, reconocido por desarrollar la teoría de la burocracia, se relaciona principalmente con:",
    options: ["Enfoque general", "Administración científica", "Enfoque neoclásico", "Escuela humanista"],
    correct: 0,
    cue: "En la clasificación vista en clase, la teoría de la burocracia de Weber se ubica dentro del Enfoque general."
  },
  {
    id: "q007",
    type: "mcq",
    q: "Robert Owen, quien defendió mejores condiciones laborales y el bienestar de los trabajadores, es antecedente de:",
    options: ["Escuela humanista", "Escuela humano-relacionista", "Antecedente", "Enfoque estructuralista"],
    correct: 0,
    cue: "Owen anticipó la preocupación por el factor humano; por ello es antecedente de la Escuela humanista."
  },
  {
    id: "q008",
    type: "mcq",
    q: "Hugo Münsterberg, quien incorporó conocimientos de psicología al ámbito laboral, pertenece a:",
    options: ["Escuela humanista", "Escuela humano-relacionista", "Administración científica", "Enfoque estructuralista"],
    correct: 0,
    cue: "Münsterberg aplicó la psicología industrial dentro de la Escuela humanista."
  },
  {
    id: "q009",
    type: "mcq",
    q: "Elton Mayo, reconocido por los estudios de Hawthorne y la importancia de las relaciones sociales en el trabajo, es representante de:",
    options: ["Escuela humanista", "Escuela humano-relacionista", "Enfoque estructuralista", "Enfoque sistémico"],
    correct: 0,
    cue: "Según el cuadro de escuelas visto en clase, Elton Mayo corresponde a la Escuela humanista (mientras Follett figura como precursora de la humano-relacionista)."
  },
  {
    id: "q010",
    type: "mcq",
    q: "Mary Parker Follett, quien destacó la coordinación, la colaboración y la resolución constructiva de conflictos, es considerada precursora de:",
    options: ["Escuela humano-relacionista", "Escuela humanista", "Enfoque estructuralista", "Enfoque sistémico"],
    correct: 0,
    cue: "Distingue el matiz de clase: Follett es precursora de la Escuela humano-relacionista; Mayo y Münsterberg están en la Escuela humanista."
  },
  {
    id: "q011",
    type: "mcq",
    q: "William Edwards Deming, reconocido por sus aportaciones a la mejora continua y al control estadístico de los procesos, pertenece al:",
    options: ["Enfoque de calidad", "Enfoque de calidad total", "Enfoque sistémico", "Enfoque neoclásico"],
    correct: 0,
    cue: "Ojo con la diferencia exacta: Deming aparece en 'Enfoque de calidad', mientras Ishikawa, Mizuno y Taguchi aparecen en 'Enfoque de calidad total'."
  },
  {
    id: "q012",
    type: "mcq",
    q: "Kaoru Ishikawa, creador del diagrama de causa-efecto, es representante de:",
    options: ["Enfoque de calidad total", "Enfoque de calidad", "Enfoque sistémico", "Enfoque neoclásico"],
    correct: 0,
    cue: "Ishikawa integra la calidad en toda la organización: Enfoque de calidad total."
  },
  {
    id: "q013",
    type: "mcq",
    q: "Shigeru Mizuno, quien promovió la integración de la calidad en todas las actividades de una organización, pertenece al:",
    options: ["Enfoque de calidad total", "Enfoque de calidad", "Enfoque estructuralista", "Enfoque neoclásico"],
    correct: 0,
    cue: "Mizuno impulsó el despliegue de la calidad en toda la empresa (Enfoque de calidad total)."
  },
  {
    id: "q014",
    type: "mcq",
    q: "Peter Drucker, quien destacó la administración por objetivos y la orientación hacia resultados, es uno de los principales representantes de:",
    options: ["Enfoque neoclásico", "Administración general", "Enfoque contemporáneo de los roles gerenciales", "Enfoque sistémico"],
    correct: 0,
    cue: "Drucker retoma los fundamentos clásicos orientándolos a resultados y objetivos (Enfoque neoclásico)."
  },
  {
    id: "q015",
    type: "mcq",
    q: "Genichi Taguchi, reconocido por sus aportaciones al diseño de productos y procesos robustos, se relaciona con:",
    options: ["Enfoque de calidad total", "Enfoque de calidad", "Administración científica", "Enfoque sistémico"],
    correct: 0,
    cue: "Taguchi forma parte del Enfoque de calidad total mediante el diseño robusto."
  },
  {
    id: "q016",
    type: "mcq",
    q: "Amitai Etzioni, quien estudió las organizaciones, sus estructuras y las relaciones de poder, pertenece a:",
    options: ["Enfoque estructuralista", "Enfoque sistémico", "Enfoque general", "Enfoque neoclásico"],
    correct: 0,
    cue: "Etzioni analizó estructuras formales/informales y poder dentro del Enfoque estructuralista."
  },
  {
    id: "q017",
    type: "mcq",
    q: "Ludwig Von Bertalanffy, creador de la teoría general de sistemas, es el principal referente de:",
    options: ["Enfoque sistémico", "Enfoque estructuralista", "Enfoque neoclásico", "Enfoque de calidad"],
    correct: 0,
    cue: "Bertalanffy formuló la teoría general de sistemas aplicada como Enfoque sistémico."
  },
  {
    id: "q018",
    type: "mcq",
    q: "Chester Barnard, quien explicó a las organizaciones como sistemas de cooperación entre personas, se relaciona con:",
    options: ["Enfoque sistémico", "Enfoque estructuralista", "Escuela humano-relacionista", "Enfoque neoclásico"],
    correct: 0,
    cue: "Barnard concibe la organización como un sistema cooperativo: Enfoque sistémico."
  },
  {
    id: "q019",
    type: "mcq",
    q: "Adam Smith, quien propuso la división del trabajo para ser más productivos, es el principal referente como:",
    options: ["Antecedente", "Administración científica", "Administración general", "Enfoque neoclásico"],
    correct: 0,
    cue: "Adam Smith se clasifica como Antecedente de la administración moderna."
  },
  {
    id: "q020",
    type: "mcq",
    q: "Henry Mintzberg, quien identificó los diferentes papeles que desempeñan los administradores dentro de las organizaciones, se relaciona con:",
    options: ["Enfoque contemporáneo de los roles gerenciales", "Enfoque neoclásico", "Enfoque estructuralista", "Enfoque sistémico"],
    correct: 0,
    cue: "Mintzberg clasificó los 10 roles o papeles gerenciales en el enfoque contemporáneo."
  },
  {
    id: "q021",
    type: "mcq",
    q: "¿Qué concepto de Taylor se refiere a analizar y establecer la mejor manera de realizar una tarea, en lugar de dejar el método a la improvisación del trabajador?",
    options: [
      "Estudio científico del trabajo",
      "Estudio de micromovimientos elementales",
      "División funcional de la dirección",
      "Estandarización por objetivos acordados"
    ],
    correct: 0,
    cue: "Taylor sustituyó el método empírico o improvisado por el estudio científico del trabajo."
  },
  {
    id: "q022",
    type: "mcq",
    q: "¿Qué aportación de Frank y Lillian Gilbreth permitió representar y estudiar movimientos elementales del trabajo?",
    options: [
      "Therbligs o movimientos elementales",
      "Gráficas de programación temporal",
      "Ciclo de mejora estadística continua",
      "Principios generales de coordinación"
    ],
    correct: 0,
    cue: "Therbligs es el apellido Gilbreth escrito casi al revés; nombra los 17 movimientos básicos."
  },
  {
    id: "q023",
    type: "mcq",
    q: "¿Cuál de los siguientes enunciados corresponde a un principio de Fayol?",
    options: [
      "Unidad de mando",
      "Administración por objetivos",
      "Estudio científico del trabajo",
      "Diseño robusto de procesos"
    ],
    correct: 0,
    cue: "Unidad de mando (cada colaborador recibe órdenes de un solo superior) es uno de los 14 principios de Fayol."
  },
  {
    id: "q024",
    type: "mcq",
    q: "En el modelo de Weber, ¿cómo se denomina la autoridad que se fundamenta en normas y en el cargo ocupado dentro de la organización?",
    options: [
      "Legal-racional",
      "Tradicional-jerárquica",
      "Carismática-institucional",
      "Funcional-operativa"
    ],
    correct: 0,
    cue: "Weber distingue tres tipos de autoridad (tradicional, carismática y legal-racional); la burocracia se basa en la legal-racional."
  },
  {
    id: "q025",
    type: "mcq",
    q: "¿Qué término se utiliza para describir la influencia que los grupos informales pueden ejercer sobre la conducta de sus integrantes, tema destacado por los estudios de Hawthorne?",
    options: [
      "Normas sociales del grupo",
      "Autoridad legal-racional informal",
      "Reglamento técnico de desempeño",
      "Principio de unidad de dirección"
    ],
    correct: 0,
    cue: "Los estudios de Hawthorne revelaron que las normas sociales del grupo regulan el ritmo y conducta más allá de las reglas formales."
  },
  {
    id: "q026",
    type: "mcq",
    q: "¿Cuál de las siguientes necesidades ocupa el nivel más alto en la jerarquía propuesta por Maslow?",
    options: ["Autorrealización", "Estima y reconocimiento", "Pertenencia social", "Seguridad"],
    correct: 0,
    cue: "De la base a la cima: fisiológicas -> seguridad -> sociales/afiliación -> estima -> autorrealización."
  },
  {
    id: "q027",
    type: "mcq",
    q: "¿Qué ciclo de mejora continua se asocia ampliamente con la filosofía de calidad promovida por Deming?",
    options: [
      "Planear, hacer, verificar y actuar",
      "Planear, organizar, dirigir y controlar",
      "Medir, comparar, corregir y sancionar",
      "Investigar, diseñar, inspeccionar y vender"
    ],
    correct: 0,
    cue: "No confundas el ciclo PHVA de Deming (Planear, Hacer, Verificar, Actuar) con las fases del proceso administrativo."
  },
  {
    id: "q028",
    type: "mcq",
    q: "¿Qué herramienta de Ishikawa organiza posibles causas de un problema en categorías para facilitar su análisis?",
    options: [
      "Diagrama de causa-efecto",
      "Diagrama de programación de Gantt",
      "Cuadro de control de Therbligs",
      "Matriz de roles gerenciales"
    ],
    correct: 0,
    cue: "También llamado espina de pescado o diagrama de Ishikawa: organiza causas en categorías (métodos, materiales, etc.)."
  },
  {
    id: "q029",
    type: "mcq",
    q: "¿Por qué Robert Owen consideraba importante invertir en el bienestar de los trabajadores?",
    options: [
      "Porque las condiciones y el trato influían en el desempeño y la vida de los trabajadores",
      "Porque los grupos informales sustituían la necesidad de planificación en la fábrica",
      "Porque el pago por pieza eliminaba automáticamente los riesgos y la fatiga",
      "Porque la autoridad carismática exigía igualdad salarial entre todos los puestos"
    ],
    correct: 0,
    cue: "Owen demostró que mejorar condiciones de vida y trato digno elevaba tanto el bienestar como la productividad."
  },
  {
    id: "q030",
    type: "mcq",
    q: "¿Qué relación estableció Hugo Münsterberg entre psicología y administración?",
    options: [
      "Los conocimientos psicológicos podían apoyar la selección, capacitación y motivación laboral",
      "La psicología debía reemplazar por completo las funciones de planeación y control",
      "El rendimiento dependía únicamente de factores físicos como iluminación y descansos",
      "Las pruebas psicológicas servían solo para diseñar estructuras jerárquicas burocráticas"
    ],
    correct: 0,
    cue: "Münsterberg vinculó la psicología aplicada con seleccionar al trabajador idóneo, capacitarlo y motivarlo."
  },
  {
    id: "q031",
    type: "mcq",
    q: "¿Qué conclusión general se asocia con los estudios de Hawthorne?",
    options: [
      "La atención, las relaciones grupales y los factores sociales pueden influir en el comportamiento laboral",
      "Las mejoras en iluminación determinan de forma aislada el nivel de productividad",
      "Los incentivos salariales individuales anulan la influencia de los grupos informales",
      "La especialización extrema de movimientos elimina la fatiga y los conflictos humanos"
    ],
    correct: 0,
    cue: "Incluso al empeorar condiciones físicas, el desempeño cambiaba por sentirse observados y por la dinámica grupal."
  },
  {
    id: "q032",
    type: "mcq",
    q: "¿Qué distingue la propuesta de Drucker sobre la administración por objetivos?",
    options: [
      "Acordar objetivos y revisar los resultados frente a ellos",
      "Centralizar todas las decisiones operativas en la alta gerencia",
      "Evaluar exclusivamente el cumplimiento de horarios y reglamentos",
      "Sustituir las metas medibles por supervisión directa permanente"
    ],
    correct: 0,
    cue: "La APO se centra en acordar metas claras y evaluar el desempeño comparando resultados frente a ellas."
  },
  {
    id: "q033",
    type: "mcq",
    q: "En el pensamiento de Mary Parker Follett, ¿qué significa el concepto de “poder con” en lugar de “poder sobre”?",
    options: [
      "Construir capacidad de acción mediante la colaboración",
      "Imponer la jerarquía formal para evitar desacuerdos internos",
      "Delegar la autoridad legal sin coordinación entre áreas",
      "Transferir la toma de decisiones únicamente al nivel operativo"
    ],
    correct: 0,
    cue: "Follett distingue poder coercitivo ('sobre') de poder coactivo/colaborativo ('con')."
  },
  {
    id: "q034",
    type: "mcq",
    q: "¿Qué elemento estudia el enfoque estructuralista que no se limita a las relaciones humanas dentro de los grupos?",
    options: [
      "La organización formal, la informal y sus vínculos con el entorno",
      "Exclusivamente los movimientos elementales de cada puesto operativo",
      "Únicamente los estímulos motivacionales individuales en el trabajo",
      "Solo la programación temporal de actividades en proyectos técnicos"
    ],
    correct: 0,
    cue: "El enfoque estructuralista integra estructura formal, organización informal y relación con el ambiente externo."
  },
  {
    id: "q035",
    type: "mcq",
    q: "¿Por qué el enfoque sistémico considera importante la retroalimentación?",
    options: [
      "Porque permite comparar resultados, corregir procesos y ajustar el funcionamiento del sistema",
      "Porque aísla a la organización de los cambios económicos del entorno",
      "Porque garantiza que la estructura jerárquica permanezca rígida e invariable",
      "Porque sustituye la coordinación entre áreas por decisiones independientes"
    ],
    correct: 0,
    cue: "Sin retroalimentación el sistema no se corrige ni se adapta: compara salidas con metas para ajustar procesos."
  },
  {
    id: "q036",
    type: "mcq",
    q: "¿Cuál era la postura de Adam Smith con respecto a la relación entre obreros e industriales?",
    options: [
      "La conciliación de intereses entre estos agentes, más el banquero, mantiene el equilibrio",
      "El control absoluto del industrial sin negociación preserva la estabilidad productiva",
      "La eliminación de la división del trabajo iguala los ingresos entre ambos sectores",
      "El Estado debe fijar unilateralmente cada tarea para evitar cualquier vínculo entre ellos"
    ],
    correct: 0,
    cue: "Smith señaló el equilibrio mediante la conciliación de intereses entre obreros, industriales y el banquero."
  },
  {
    id: "q037",
    type: "mcq",
    q: "¿Qué busca principalmente el diseño robusto de Genichi Taguchi?",
    options: [
      "Lograr productos y procesos menos sensibles a factores de variación",
      "Detectar fallas únicamente mediante inspección al finalizar la producción",
      "Reducir costos eliminando los estándares de tolerancia en materiales",
      "Aumentar la velocidad del trabajo mediante incentivos por destajo"
    ],
    correct: 0,
    cue: "Robusto significa que el producto o proceso mantiene su calidad aun ante variaciones o ruido externo."
  },
  {
    id: "q038",
    type: "mcq",
    q: "¿Qué plantea la calidad total respecto a la responsabilidad por la calidad?",
    options: [
      "Debe involucrar a todas las áreas y personas de la organización",
      "Corresponde exclusivamente al departamento de control de calidad",
      "Recae únicamente en la alta dirección y en auditorías externas",
      "Se limita a la etapa final de empaque e inspección del producto"
    ],
    correct: 0,
    cue: "La palabra 'total' indica compromiso transversal de toda la organización, desde el diseño hasta el servicio."
  },
  {
    id: "q039",
    type: "mcq",
    q: "Una empresa busca reducir el tiempo de fabricación. El analista registra cada movimiento de los operarios y elimina los pasos innecesarios antes de establecer un procedimiento estándar. ¿Qué autor o autores orientan esta intervención?",
    options: ["Frank y Lillian Gilbreth", "Henry Gantt", "Elton Mayo", "William Edwards Deming"],
    correct: 0,
    cue: "Registrar cada movimiento y suprimir los innecesarios es la esencia del estudio de movimientos de los Gilbreth."
  },
  {
    id: "q040",
    type: "mcq",
    q: "Una supervisora debe programar las tareas de un proyecto, identificar cuáles pueden realizarse simultáneamente y vigilar sus fechas de inicio y conclusión. ¿Qué recurso sería el más pertinente?",
    options: ["Diagrama de Gantt", "Diagrama de Ishikawa", "Ciclo PHVA de Deming", "Diseño robusto de Taguchi"],
    correct: 0,
    cue: "Visualizar tareas paralelas y fechas de inicio/fin en el tiempo es la función clásica del Diagrama de Gantt."
  },
  {
    id: "q041",
    type: "mcq",
    q: "Un trabajador expresa preocupación constante por accidentes y por la posibilidad de perder su empleo. La empresa mejora las condiciones de seguridad y ofrece mayor estabilidad. ¿Qué necesidad está atendiendo según Maslow?",
    options: ["Seguridad", "Fisiológicas", "Afiliación", "Estima"],
    correct: 0,
    cue: "Protección física frente a accidentes y estabilidad laboral pertenecen al segundo nivel: Seguridad."
  },
  {
    id: "q042",
    type: "mcq",
    q: "En una fábrica se repiten defectos en una pieza. El equipo clasifica las causas posibles en métodos, materiales, maquinaria, mano de obra y medición. ¿Qué herramienta aplica?",
    options: ["Diagrama de Ishikawa", "Diagrama de Gantt", "Estudio de Therbligs", "Gráfica de control de Taguchi"],
    correct: 0,
    cue: "Agrupar posibles causas de un defecto en categorías (las 5M/6M) define al Diagrama de Ishikawa o causa-efecto."
  },
  {
    id: "q043",
    type: "mcq",
    q: "Una directora acuerda con cada área metas medibles, responsables y fechas de revisión. Al final del periodo compara los resultados con los objetivos acordados. ¿Qué propuesta aplica?",
    options: [
      "Administración por objetivos de Drucker",
      "Teoría general de la administración de Fayol",
      "Modelo burocrático legal-racional de Weber",
      "Sistema cooperativo de Chester Barnard"
    ],
    correct: 0,
    cue: "Metas medibles acordadas + revisión de resultados frente a ellas = Administración por objetivos (Drucker)."
  },
  {
    id: "q044",
    type: "mcq",
    q: "Dos departamentos mantienen desacuerdos por la distribución de recursos. La dirección facilita una conversación para encontrar una solución que integre las necesidades de ambos, en lugar de imponer una decisión. ¿Qué autora inspira esta intervención?",
    options: ["Mary Parker Follett", "Elton Mayo", "Amitai Etzioni", "Lillian Gilbreth"],
    correct: 0,
    cue: "Integrar necesidades para resolver conflictos constructivamente ('poder con') es el aporte clave de Mary Parker Follett."
  },
  {
    id: "q045",
    type: "mcq",
    q: "El área de recursos humanos quiere mejorar la selección de personal para un puesto que exige atención, aptitudes específicas y adaptación al trabajo. ¿Qué aportación es más pertinente?",
    options: [
      "La psicología aplicada de Hugo Münsterberg",
      "La división técnica del trabajo de Adam Smith",
      "El modelo de autoridad legal-racional de Weber",
      "El diagrama de programación de Henry Gantt"
    ],
    correct: 0,
    cue: "Selección según aptitudes psicológicas y adaptación al puesto corresponde a Hugo Münsterberg."
  },
  {
    id: "q046",
    type: "mcq",
    q: "Una organización tiene metas poco claras, funciones duplicadas y decisiones concentradas en una sola persona. Se requiere ordenar la estructura, definir responsabilidades y establecer coordinación administrativa. ¿Qué enfoque ofrece herramientas directas para reorganizar sus funciones y principios generales?",
    options: [
      "Teoría clásica o general de Fayol",
      "Escuela humano-relacionista de Follett",
      "Enfoque sistémico de Bertalanffy",
      "Administración científica de los Gilbreth"
    ],
    correct: 0,
    cue: "Ordenar estructura directiva, evitar duplicidad y aplicar principios generales apunta a la Teoría clásica o general de Fayol."
  },
  {
    id: "q047",
    type: "mcq",
    q: "Una compañía tiene dificultades porque cada departamento optimiza sus propios resultados, aunque esto perjudica el desempeño global. ¿Qué diagnóstico corresponde mejor al enfoque sistémico?",
    options: [
      "Las áreas son interdependientes y deben coordinarse para lograr el propósito del conjunto",
      "Cada departamento necesita mayor autonomía presupuestaria para competir internamente",
      "El problema se corrige aplicando incentivos individuales basados únicamente en tiempos estándar",
      "La dirección debe aislar los procesos de cada área para evitar influencias del entorno"
    ],
    correct: 0,
    cue: "En un sistema, optimizar una parte sin coordinar el todo daña el desempeño global por la interdependencia."
  },
  {
    id: "q048",
    type: "mcq",
    q: "Una institución cuenta con reglamentos y jerarquías claras, pero también existen acuerdos informales, grupos de influencia y tensiones entre objetivos institucionales y necesidades de los miembros. ¿Qué enfoque permite analizar conjuntamente estos elementos?",
    options: ["Enfoque estructuralista", "Enfoque de calidad total", "Administración científica", "Enfoque neoclásico"],
    correct: 0,
    cue: "Tensiones entre estructura formal, grupos informales y poder es el núcleo del Enfoque estructuralista."
  },
  {
    id: "q049",
    type: "mcq",
    q: "Una empresa afirma que su programa de calidad fracasó porque los defectos siguen apareciendo. Al revisar el proceso, se descubre que solo inspecciona el producto terminado y no previene errores ni involucra a las áreas desde el diseño. ¿Qué cambio responde mejor a la filosofía de calidad total?",
    options: [
      "Incorporar prevención, mejora continua y participación de toda la organización",
      "Duplicar el número de inspectores al final de la línea sin cambiar el diseño",
      "Concentrar la responsabilidad de los defectos exclusivamente en la gerencia de planta",
      "Incrementar la producción por hora para compensar las piezas defectuosas"
    ],
    correct: 0,
    cue: "La calidad total no inspecciona al final solamente: previene desde el diseño e involucra a todos."
  },
  {
    id: "q050",
    type: "mcq",
    q: "Un gerente dedica tiempo a atender una negociación con proveedores, resolver una interrupción operativa, comunicar información relevante al equipo y representar a la empresa en un evento. ¿Qué análisis permite clasificar esas actividades en papeles gerenciales?",
    options: [
      "Los roles interpersonales, informativos y decisorios de Mintzberg",
      "Las funciones administrativas originales de Henri Fayol",
      "Los niveles de necesidades humanas de Abraham Maslow",
      "Las categorías de análisis causal de Kaoru Ishikawa"
    ],
    correct: 0,
    cue: "Negociar/resolver (decisorios), comunicar (informativos) y representar (interpersonales) corresponden a Mintzberg."
  },

  // === PROCESO ADMINISTRATIVO: ETAPAS, AUXILIARES Y PRINCIPIOS ===
  {
    id: "q051",
    type: "mcq",
    q: "Dentro del proceso administrativo, ¿a qué fase o categoría pertenece “Objetivos”?",
    options: ["Planear", "Auxiliar de planear", "Organizar", "Controlar"],
    correct: 0,
    cue: "Los objetivos son una etapa directa de Planear (definen hacia dónde se dirige la organización)."
  },
  {
    id: "q052",
    type: "mcq",
    q: "Dentro del proceso administrativo, ¿a qué fase o categoría pertenece “Supervisión”?",
    options: ["Dirigir", "Auxiliar de dirigir", "Controlar", "Organizar"],
    correct: 0,
    cue: "Atención: Supervisión es una etapa de Dirigir (acompañar la ejecución), no de Controlar."
  },
  {
    id: "q053",
    type: "mcq",
    q: "Dentro del proceso administrativo, ¿a qué fase o categoría pertenece “Liderazgo”?",
    options: ["Auxiliar de dirigir", "Dirigir", "Organizar", "Auxiliar de planear"],
    correct: 0,
    cue: "Distingue etapas de auxiliares: Liderazgo es Auxiliar de dirigir (no etapa directa)."
  },
  {
    id: "q054",
    type: "mcq",
    q: "Dentro del proceso administrativo, ¿a qué fase o categoría pertenece “Registrar resultados”?",
    options: ["Controlar", "Dirigir", "Planear", "Organizar"],
    correct: 0,
    cue: "Registrar resultados forma parte de Controlar para poder comparar después contra estándares."
  },
  {
    id: "q055",
    type: "mcq",
    q: "Dentro del proceso administrativo, ¿a qué fase o categoría pertenece “Investigación”?",
    options: ["Auxiliar de planear", "Planear", "Controlar", "Auxiliar de dirigir"],
    correct: 0,
    cue: "La Investigación aporta datos previos, por eso es Auxiliar de planear (como Normas y Valores)."
  },
  {
    id: "q056",
    type: "mcq",
    q: "Dentro del proceso administrativo, ¿a qué fase o categoría pertenece “Toma de decisiones”?",
    options: ["Dirigir", "Auxiliar de dirigir", "Planear", "Controlar"],
    correct: 0,
    cue: "Toma de decisiones es etapa de Dirigir (junto con integración, motivación, comunicación y supervisión)."
  },
  {
    id: "q057",
    type: "mcq",
    q: "Dentro del proceso administrativo, ¿a qué fase o categoría pertenece “Establecer estándares”?",
    options: ["Controlar", "Planear", "Organizar", "Auxiliar de planear"],
    correct: 0,
    cue: "Aunque parece previo, Establecer estándares es la primera etapa de Controlar."
  },
  {
    id: "q058",
    type: "mcq",
    q: "Dentro del proceso administrativo, ¿a qué fase o categoría pertenece “Presupuestos”?",
    options: ["Planear", "Auxiliar de planear", "Controlar", "Organizar"],
    correct: 0,
    cue: "Los presupuestos expresan planes en términos numéricos/financieros: etapa de Planear."
  },
  {
    id: "q059",
    type: "mcq",
    q: "Dentro del proceso administrativo, ¿a qué fase o categoría pertenece “Comparar resultados con estándares”?",
    options: ["Controlar", "Dirigir", "Planear", "Organizar"],
    correct: 0,
    cue: "Comparar lo ejecutado con el estándar esperado es la esencia de Controlar."
  },
  {
    id: "q060",
    type: "mcq",
    q: "Dentro del proceso administrativo, ¿a qué fase o categoría pertenece “División del trabajo”?",
    options: ["Organizar", "Planear", "Dirigir", "Controlar"],
    correct: 0,
    cue: "Organizar tiene dos grandes etapas: División del trabajo y Coordinación."
  },
  {
    id: "q061",
    type: "mcq",
    q: "Dentro del proceso administrativo, ¿a qué fase o categoría pertenece “Normas”?",
    options: ["Auxiliar de planear", "Planear", "Organizar", "Controlar"],
    correct: 0,
    cue: "Recuerda los 3 auxiliares de Planear vistos en clase: Investigación, Normas y Valores."
  },
  {
    id: "q062",
    type: "mcq",
    q: "Dentro del proceso administrativo, ¿a qué fase o categoría pertenece “Integración”?",
    options: ["Dirigir", "Organizar", "Auxiliar de dirigir", "Planear"],
    correct: 0,
    cue: "Clave de clase: Integración pertenece a Dirigir (no la confundas con Organizar)."
  },
  {
    id: "q063",
    type: "mcq",
    q: "Dentro del proceso administrativo, ¿a qué fase o categoría pertenece “Valores”?",
    options: ["Auxiliar de planear", "Planear", "Auxiliar de dirigir", "Dirigir"],
    correct: 0,
    cue: "Valores, junto con Normas e Investigación, es Auxiliar de planear."
  },
  {
    id: "q064",
    type: "mcq",
    q: "Dentro del proceso administrativo, ¿a qué fase o categoría pertenece “Coordinación”?",
    options: ["Organizar", "Dirigir", "Planear", "Auxiliar de dirigir"],
    correct: 0,
    cue: "En las 4 fases, Coordinación es etapa de Organizar (junto con División del trabajo)."
  },
  {
    id: "q065",
    type: "mcq",
    q: "Dentro del proceso administrativo, ¿a qué fase o categoría pertenece “Misión”?",
    options: ["Planear", "Auxiliar de planear", "Organizar", "Dirigir"],
    correct: 0,
    cue: "Misión, objetivos, estrategias, políticas y presupuestos son etapas de Planear."
  },
  {
    id: "q066",
    type: "mcq",
    q: "Dentro del proceso administrativo, ¿a qué fase o categoría pertenece “Políticas”?",
    options: ["Planear", "Auxiliar de planear", "Organizar", "Controlar"],
    correct: 0,
    cue: "No confundir Políticas (etapa de Planear) con Normas (auxiliar de planear)."
  },
  {
    id: "q067",
    type: "mcq",
    q: "Dentro del proceso administrativo, ¿a qué fase o categoría pertenece “Comunicación”?",
    options: ["Dirigir", "Auxiliar de dirigir", "Organizar", "Controlar"],
    correct: 0,
    cue: "Comunicación es etapa de Dirigir (mientras Liderazgo es su auxiliar)."
  },
  {
    id: "q068",
    type: "mcq",
    q: "Dentro del proceso administrativo, ¿a qué fase o categoría pertenece “Estrategias”?",
    options: ["Planear", "Auxiliar de planear", "Organizar", "Dirigir"],
    correct: 0,
    cue: "Las estrategias definen los cursos de acción en la fase de Planear."
  },
  {
    id: "q069",
    type: "mcq",
    q: "Dentro del proceso administrativo, ¿a qué fase o categoría pertenece “Establecer medidas de corrección necesarias”?",
    options: ["Controlar", "Dirigir", "Planear", "Organizar"],
    correct: 0,
    cue: "La retroalimentación correctiva cierra el ciclo de Controlar."
  },
  {
    id: "q070",
    type: "mcq",
    q: "Dentro del proceso administrativo, ¿a qué fase o categoría pertenece “Motivación”?",
    options: ["Dirigir", "Auxiliar de dirigir", "Organizar", "Controlar"],
    correct: 0,
    cue: "Motivación es etapa directa de Dirigir; Liderazgo es auxiliar de dirigir."
  },
  {
    id: "q071",
    type: "mcq",
    q: "Dentro del proceso administrativo, ¿a qué fase o categoría pertenece “Medir resultados”?",
    options: ["Controlar", "Planear", "Dirigir", "Organizar"],
    correct: 0,
    cue: "Establecer estándares, medir resultados, registrar, comparar y corregir integran Controlar."
  },

  // === PRINCIPIOS DEL PROCESO ADMINISTRATIVO ===
  {
    id: "q072",
    type: "mcq",
    q: "¿A qué fase del proceso administrativo pertenece el principio “De la paridad autoridad - responsabilidad”?",
    options: ["Organizar", "Dirigir", "Planear", "Controlar"],
    correct: 0,
    cue: "A cada grado de responsabilidad conferido en la estructura debe corresponder el grado de autoridad necesario (Organizar)."
  },
  {
    id: "q073",
    type: "mcq",
    q: "¿A qué fase del proceso administrativo pertenece el principio “De la armonía del objetivo”?",
    options: ["Dirigir", "Planear", "Organizar", "Controlar"],
    correct: 0,
    cue: "La dirección será eficiente si logra armonizar los objetivos individuales con los organizacionales (Dirigir)."
  },
  {
    id: "q074",
    type: "mcq",
    q: "¿A qué fase del proceso administrativo pertenece el principio “De la oportunidad”?",
    options: ["Controlar", "Planear", "Dirigir", "Organizar"],
    correct: 0,
    cue: "El control debe aplicarse antes de que el error ocurra o a tiempo para corregirlo (Controlar)."
  },
  {
    id: "q075",
    type: "mcq",
    q: "¿A qué fase del proceso administrativo pertenece el principio “De la coordinación”?",
    options: ["Organizar", "Dirigir", "Planear", "Controlar"],
    correct: 0,
    cue: "Las unidades de la organización deben mantenerse en equilibrio armónico (Organizar)."
  },
  {
    id: "q076",
    type: "mcq",
    q: "¿A qué fase del proceso administrativo pertenece el principio “Del aprovechamiento del conflicto”?",
    options: ["Dirigir", "Organizar", "Controlar", "Planear"],
    correct: 0,
    cue: "El conflicto durante la ejecución obliga a buscar soluciones nuevas y mejores (Dirigir)."
  },
  {
    id: "q077",
    type: "mcq",
    q: "¿A qué fase del proceso administrativo pertenece el principio “De la unidad”?",
    options: ["Planear", "Organizar", "Dirigir", "Controlar"],
    correct: 0,
    cue: "Todos los planes específicos de la empresa deben integrarse a un plan general (Planear)."
  },
  {
    id: "q078",
    type: "mcq",
    q: "¿A qué fase del proceso administrativo pertenece el principio “De la jerarquía”?",
    options: ["Organizar", "Dirigir", "Planear", "Controlar"],
    correct: 0,
    cue: "Establecer centros de autoridad y líneas claras de mando es principio de Organizar."
  },
  {
    id: "q079",
    type: "mcq",
    q: "¿A qué fase del proceso administrativo pertenece el principio “Del objetivo”?",
    options: ["Organizar", "Planear", "Dirigir", "Controlar"],
    correct: 0,
    cue: "Clave de clase: el principio 'Del objetivo' pertenece a Organizar (toda actividad organizada existe en función de los objetivos)."
  },
  {
    id: "q080",
    type: "mcq",
    q: "¿A qué fase del proceso administrativo pertenece el principio “De la excepción”?",
    options: ["Controlar", "Dirigir", "Organizar", "Planear"],
    correct: 0,
    cue: "El control debe concentrarse en las desviaciones excepcionales para ahorrar tiempo directivo (Controlar)."
  },
  {
    id: "q081",
    type: "mcq",
    q: "¿A qué fase del proceso administrativo pertenece el principio “De la costeabilidad”?",
    options: ["Controlar", "Planear", "Organizar", "Dirigir"],
    correct: 0,
    cue: "Un sistema de control solo se justifica si el ahorro que genera supera su costo (Controlar)."
  },

  // === PIRÁMIDE DE NIVELES GERENCIALES ===
  {
    id: "q082",
    type: "mcq",
    q: "¿Cuál descripción corresponde con exactitud al nivel superior de la pirámide gerencial?",
    options: [
      "Gerencia de alto nivel (Gerente general, CEO, Director); responsabilidad sobre toda la empresa (✓✓✓✓) y autoridad sobre la gerencia intermedia (✓✓✓)",
      "Gerencia de alto nivel (Jefe de área, CEO, Director); responsabilidad sobre toda la empresa (✓✓✓✓) y autoridad directa sobre todo el personal operativo (✓✓✓✓)",
      "Gerencia intermedia (Gerente general, Jefe de RH); responsabilidad sobre gran parte de la empresa (✓✓✓) y autoridad sobre la gerencia de primera línea (✓✓)",
      "Gerencia de alto nivel (Director, Jefe de producción); responsabilidad por parte de la empresa (✓✓✓) y autoridad sobre la gerencia de primera línea (✓✓)"
    ],
    correct: 0,
    cue: "Cima: Gerencia de alto nivel (Gerente general, CEO, Director), responsabilidad ✓✓✓✓ (toda la empresa) y autoridad ✓✓✓ sobre gerencia intermedia."
  },
  {
    id: "q083",
    type: "mcq",
    q: "¿Cuál descripción corresponde con exactitud al segundo nivel de la pirámide gerencial?",
    options: [
      "Gerencia intermedia (Jefe de producción, Jefe de ingeniería, Jefe de RH); responsabilidad sobre gran parte de la empresa (✓✓✓) y autoridad sobre la gerencia de primera línea (✓✓)",
      "Gerencia de primera línea (Jefe de producción, Jefe de ingeniería); responsabilidad sobre toda la empresa (✓✓✓) y autoridad sobre el personal operativo (✓)",
      "Gerencia intermedia (Director, Jefe de RH, Prefecto); responsabilidad por parte de la empresa (✓✓) y autoridad sobre la gerencia de primera línea (✓✓✓)",
      "Gerencia intermedia (Gerente general, Jefe de área); responsabilidad sobre gran parte de la empresa (✓✓) y autoridad sin personal a cargo (∅)"
    ],
    correct: 0,
    cue: "Segundo nivel: Gerencia intermedia (Jefes de producción, ingeniería, RH), responsabilidad ✓✓✓ y autoridad ✓✓ sobre primera línea."
  },
  {
    id: "q084",
    type: "mcq",
    q: "¿Cuál descripción corresponde con exactitud al tercer nivel de la pirámide gerencial?",
    options: [
      "Gerencia de primera línea o supervisión (Maestro, Prefecto, Jefe de área); responsabilidad por parte de la empresa (✓✓) y autoridad sobre el personal operativo (✓)",
      "Gerencia intermedia o supervisión (Jefe de RH, Prefecto, Jefe de área); responsabilidad sobre gran parte de la empresa (✓✓✓) y autoridad sobre el personal operativo (✓✓)",
      "Gerencia de primera línea (Cajero, Maestro, Jefe de área); responsabilidad muy poca (✓) y autoridad sobre la gerencia intermedia (✓✓)",
      "Personal de supervisión (Jefe de producción, Auxiliar); responsabilidad por parte de la empresa (✓✓) y sin autoridad formal (∅)"
    ],
    correct: 0,
    cue: "Tercer nivel: Gerencia de primera línea o supervisión (Maestro, Prefecto, Jefe de área), responsabilidad ✓✓ y autoridad ✓ sobre operativos."
  },
  {
    id: "q085",
    type: "mcq",
    q: "¿Cuál descripción corresponde con exactitud al cuarto nivel (base) de la pirámide administrativa?",
    options: [
      "Personal operativo (Cajero, obrero, auxiliar; puestos de ejecución sin personal a cargo); responsabilidad muy poca parte de la empresa (✓) y autoridad sobre nadie (∅)",
      "Gerencia de primera línea (Cajero, obrero, jefe de área); responsabilidad por parte de la empresa (✓✓) y autoridad sobre auxiliares (✓)",
      "Personal operativo (Prefecto, obrero, auxiliar); responsabilidad muy poca parte (✓) y autoridad sobre personal eventual (✓)",
      "Personal operativo (Obrero, jefe de producción, auxiliar); responsabilidad por parte de la empresa (✓✓) y autoridad sobre nadie (∅)"
    ],
    correct: 0,
    cue: "Base de la pirámide: Personal operativo (cajero, obrero, auxiliar), ejecución sin personal a cargo, responsabilidad ✓ y autoridad ∅."
  },

  // === NATURALEZA DE LA ADMINISTRACIÓN, PROCESO Y RECURSOS ===
  {
    id: "q086",
    type: "mcq",
    q: "La administración es una ciencia del ámbito social debido a que:",
    options: [
      "Estudia la interacción entre los individuos cuando se persiguen fines comunes al grupo y la forma de lograrlos de la manera más óptima",
      "Aplica fórmulas exactas de laboratorio para predecir el rendimiento económico sin intervención humana",
      "Regula únicamente las normas jurídicas que rigen la creación de empresas e instituciones públicas",
      "Se limita a cuantificar las entradas materiales y salidas financieras sin analizar al grupo social"
    ],
    correct: 0,
    cue: "Es ciencia social porque su objeto de estudio es la interacción humana coordinada para alcanzar fines comunes de forma óptima."
  },
  {
    id: "q087",
    type: "mcq",
    q: "El nombre del administrador que dio carácter de ciencia a la administración es:",
    options: ["Adam Smith", "Frederick Winslow Taylor", "Henri Fayol", "Max Weber"],
    correct: 0,
    cue: "Dato clave visto en clase: Adam Smith es señalado como quien dio carácter de ciencia a la administración."
  },
  {
    id: "q088",
    type: "mcq",
    q: "La administración es una técnica debido a:",
    options: [
      "Que posee procesos y procedimientos concretos",
      "Que estudia las relaciones afectivas dentro de los grupos sociales",
      "Que formula principios filosóficos universales sobre la conducta",
      "Que depende exclusivamente de la experiencia empírica y el carisma"
    ],
    correct: 0,
    cue: "Ciencia = conocimiento organizado; técnica = aplicación práctica mediante procesos y procedimientos concretos."
  },
  {
    id: "q089",
    type: "mcq",
    q: "El proceso administrativo cuenta con cuatro fases conocidas como:",
    options: [
      "Funciones administrativas",
      "Principios generales de organización",
      "Etapas auxiliares de dirección",
      "Papeles gerenciales internos"
    ],
    correct: 0,
    cue: "Planear, organizar, dirigir y controlar reciben el nombre de funciones administrativas."
  },
  {
    id: "q090",
    type: "mcq",
    q: "Las fases del proceso administrativo tienen base en los aportes de:",
    options: ["Henri Fayol", "Frederick Winslow Taylor", "Adam Smith", "Peter Drucker"],
    correct: 0,
    cue: "Henri Fayol sentó las bases del proceso administrativo con sus funciones administrativas."
  },
  {
    id: "q091",
    type: "mcq",
    q: "Las funciones administrativas originales son:",
    options: [
      "Planificar, organizar, coordinar, dirigir, controlar",
      "Planear, organizar, dirigir y controlar",
      "Prever, integrar, motivar, supervisar y evaluar",
      "Investigar, planificar, delegar, ejecutar y corregir"
    ],
    correct: 0,
    cue: "Ojo con la trampa: hoy usamos 4 fases, pero las funciones administrativas originales propuestas por Fayol incluían 5 (sumando 'coordinar')."
  },
  {
    id: "q092",
    type: "mcq",
    q: "El proceso administrativo debe ser:",
    options: [
      "Constante, continuo, cíclico",
      "Lineal, secuencial y definitivo",
      "Eventual, rígido y unidireccional",
      "Independiente, aislado y temporal"
    ],
    correct: 0,
    cue: "Al concluir el control se retroalimenta una nueva planeación: es constante, continuo y cíclico."
  },
  {
    id: "q093",
    type: "mcq",
    q: "Respecto a la aplicación del proceso administrativo, ¿qué afirmación es correcta?",
    options: [
      "Deben definirse sus fases de acuerdo con el propósito del grupo social, dando seguimiento a cada una y conectándolas entre sí",
      "Cada fase debe aplicarse de manera aislada e independiente para evitar que el control modifique lo planeado",
      "Solo las empresas con fines de lucro requieren conectar sus fases, mientras los grupos sociales omiten la dirección",
      "Una vez cumplida la planeación inicial, no es necesario dar seguimiento ni conectar las fases posteriores"
    ],
    correct: 0,
    cue: "Las fases se adaptan al propósito del grupo, requieren seguimiento y están interconectadas entre sí."
  },
  {
    id: "q094",
    type: "mcq",
    q: "¿Cuál afirmación es correcta respecto a la optimización de los recursos y el capital humano?",
    options: [
      "No son el propósito principal de la administración, sino el medio para lograr el fin común",
      "Constituyen el único propósito final de la administración, por encima de las metas del grupo social",
      "Representan el propósito principal únicamente en empresas industriales, pero no en organizaciones de servicio",
      "Sustituyen al fin común siempre que exista eficiencia financiera en la organización"
    ],
    correct: 0,
    cue: "Revisa la definición: se optimizan recursos y capital humano *para* lograr el fin común; el propósito es el fin común."
  },
  {
    id: "q095",
    type: "mcq",
    q: "Sobre “capital humano” y “recursos humanos”, ¿qué enunciado es correcto?",
    options: [
      "No son sinónimos; el concepto de capital humano reconoce a las personas como seres pensantes y sensibles con conocimientos, habilidades y capacidades",
      "Son sinónimos exactos porque ambos términos tratan a las personas como insumos técnicos intercambiables",
      "Son sinónimos únicamente cuando las personas ocupan puestos operativos sin personal a cargo",
      "No son sinónimos porque recursos humanos se refiere solo a directivos y capital humano solo a obreros"
    ],
    correct: 0,
    cue: "Capital humano y recursos humanos NO son sinónimos: la descripción de seres pensantes y sensibles corresponde a capital humano."
  },
  {
    id: "q096",
    type: "mcq",
    q: "¿Cómo generan valor los recursos materiales, técnicos y financieros dentro de la organización?",
    options: [
      "Gracias al capital humano, ya que son las personas quienes los utilizan y gestionan para lograr los objetivos organizacionales",
      "De manera automática por su simple adquisición contable, sin requerir gestión del capital humano",
      "Exclusivamente a través de sistemas informáticos que reemplazan la intervención humana en la toma de decisiones",
      "Únicamente cuando se convierten en préstamos bancarios o activos líquidos sin uso operativo"
    ],
    correct: 0,
    cue: "Ningún recurso material, técnico o financiero produce valor por sí solo sin personas que lo gestionen."
  },
  {
    id: "q097",
    type: "mcq",
    q: "¿Cuándo pueden transformarse los recursos materiales y técnicos en recursos financieros?",
    options: [
      "Cuando se modifica la finalidad para la cual fueron adquiridos y se destinan a la generación de valor económico para la organización",
      "Únicamente cuando se deprecian por completo y dejan de figurar en la estructura organizacional",
      "Solo cuando se transfieren al capital humano como prestaciones laborales no monetarias",
      "Nunca pueden transformarse, pues la clasificación de cada recurso es permanente e irreversible"
    ],
    correct: 0,
    cue: "Ejemplo: vender maquinaria o comercializar un sistema creado internamente cambia su finalidad a generar valor económico."
  },
  {
    id: "q098",
    type: "mcq",
    q: "¿Cuál enunciado describe correctamente el propósito principal de la administración?",
    options: [
      "Lograr el fin común del grupo social alcanzándolo necesariamente con eficiencia y eficacia",
      "Alcanzar los objetivos del grupo social sin importar el desperdicio de recursos ni el tiempo empleado",
      "Maximizar la autoridad jerárquica de la gerencia sin considerar las metas colectivas del grupo",
      "Acumular recursos financieros y técnicos aun cuando no se alcance el objetivo planteado"
    ],
    correct: 0,
    cue: "El propósito es el fin común, pero logrado *con eficiencia y eficacia* (no a cualquier costo)."
  },
  {
    id: "q099",
    type: "mcq",
    q: "Las fases del proceso administrativo tienen:",
    options: [
      "Etapas y principios",
      "Roles activos y pasivos",
      "Normas y reglamentos burocráticos",
      "Niveles operativos y estratégicos"
    ],
    correct: 0,
    cue: "Cada fase del proceso administrativo se compone de sus etapas (qué hacer) y sus principios (reglas para hacerlo bien)."
  },

  // === CLASIFICACIÓN DE RECURSOS ===
  {
    id: "q100",
    type: "mcq",
    q: "Clasifica el siguiente recurso según el tipo al que pertenece: Inversiones.",
    options: ["Recurso financiero", "Recurso material", "Recurso técnico", "Capital humano"],
    correct: 0,
    cue: "Las inversiones representan capital monetario colocado para generar rendimiento: Recurso financiero."
  },
  {
    id: "q101",
    type: "mcq",
    q: "Clasifica el siguiente recurso según el tipo al que pertenece: Personal administrativo.",
    options: ["Capital humano", "Recurso técnico", "Recurso material", "Recurso financiero"],
    correct: 0,
    cue: "Todas las personas que integran la organización (administrativos, directivos, operativos) son Capital humano."
  },
  {
    id: "q102",
    type: "mcq",
    q: "Clasifica el siguiente recurso según el tipo al que pertenece: Directivos.",
    options: ["Capital humano", "Recurso técnico", "Recurso financiero", "Recurso material"],
    correct: 0,
    cue: "Los directivos aportan conocimiento, liderazgo y toma de decisiones: Capital humano."
  },
  {
    id: "q103",
    type: "mcq",
    q: "Clasifica el siguiente recurso según el tipo al que pertenece: Maquinaria.",
    options: ["Recurso material", "Recurso técnico", "Recurso financiero", "Capital humano"],
    correct: 0,
    cue: "La maquinaria es un bien físico tangible usado en la operación: Recurso material (no técnico)."
  },
  {
    id: "q104",
    type: "mcq",
    q: "Clasifica el siguiente recurso según el tipo al que pertenece: Mobiliario.",
    options: ["Recurso material", "Recurso técnico", "Recurso financiero", "Capital humano"],
    correct: 0,
    cue: "Muebles, escritorios y equipo físico de oficina son Recursos materiales."
  },
  {
    id: "q105",
    type: "mcq",
    q: "Clasifica el siguiente recurso según el tipo al que pertenece: Efectivo.",
    options: ["Recurso financiero", "Recurso material", "Recurso técnico", "Capital humano"],
    correct: 0,
    cue: "El dinero líquido disponible en caja o bancos es Recurso financiero."
  },
  {
    id: "q106",
    type: "mcq",
    q: "Clasifica el siguiente recurso según el tipo al que pertenece: Procedimientos de trabajo.",
    options: ["Recurso técnico", "Recurso material", "Capital humano", "Recurso financiero"],
    correct: 0,
    cue: "Métodos, manuales, fórmulas y procedimientos son intangibles operativos: Recurso técnico."
  },
  {
    id: "q107",
    type: "mcq",
    q: "Clasifica el siguiente recurso según el tipo al que pertenece: Préstamos bancarios.",
    options: ["Recurso financiero", "Recurso técnico", "Recurso material", "Capital humano"],
    correct: 0,
    cue: "El financiamiento ajeno obtenido vía crédito es Recurso financiero."
  },
  {
    id: "q108",
    type: "mcq",
    q: "Clasifica el siguiente recurso según el tipo al que pertenece: Materias primas.",
    options: ["Recurso material", "Recurso técnico", "Recurso financiero", "Capital humano"],
    correct: 0,
    cue: "Insumos físicos que se transforman en producto terminado: Recurso material."
  },
  {
    id: "q109",
    type: "mcq",
    q: "Clasifica el siguiente recurso según el tipo al que pertenece: Sistemas informáticos.",
    options: ["Recurso técnico", "Recurso material", "Recurso financiero", "Capital humano"],
    correct: 0,
    cue: "No confundir el hardware físico con sistemas/software/procesos: los Sistemas informáticos son Recurso técnico."
  },
  {
    id: "q110",
    type: "mcq",
    q: "Clasifica el siguiente recurso según el tipo al que pertenece: Edificios.",
    options: ["Recurso material", "Recurso financiero", "Recurso técnico", "Capital humano"],
    correct: 0,
    cue: "Instalaciones e inmuebles físicos utilizados para operar son Recursos materiales."
  },
  {
    id: "q111",
    type: "mcq",
    q: "Clasifica el siguiente recurso según el tipo al que pertenece: Trabajadores especializados.",
    options: ["Capital humano", "Recurso técnico", "Recurso material", "Recurso financiero"],
    correct: 0,
    cue: "Aunque tengan habilidad técnica, son personas: Capital humano."
  },
  {
    id: "q112",
    type: "mcq",
    q: "¿Qué combinación asocia correctamente cada fase del proceso administrativo con dos etapas que la integran (sin incluir auxiliares)?",
    options: [
      "Planear (misión y objetivos) | Organizar (división del trabajo y coordinación) | Dirigir (toma de decisiones y comunicación) | Controlar (establecer estándares y medir resultados)",
      "Planear (investigación y normas) | Organizar (división del trabajo e integración) | Dirigir (liderazgo y motivación) | Controlar (establecer estándares y presupuestos)",
      "Planear (misión y valores) | Organizar (jerarquía y coordinación) | Dirigir (toma de decisiones y liderazgo) | Controlar (medir resultados y supervisión)",
      "Planear (objetivos y presupuestos) | Organizar (integración y comunicación) | Dirigir (supervisión y coordinación) | Controlar (registrar resultados y normas)"
    ],
    correct: 0,
    cue: "Trampas comunes: 'investigación', 'normas' y 'valores' son auxiliares de planear; 'liderazgo' es auxiliar de dirigir; 'supervisión' e 'integración' pertenecen a Dirigir."
  },

  // === PAPELES GERENCIALES DE MINTZBERG ===
  {
    id: "q113",
    type: "mcq",
    q: "Durante una ceremonia de reconocimiento, el director representa oficialmente a la institución y firma un documento en nombre de ella. ¿Qué papel gerencial desempeña?",
    options: ["Hombre clave", "Interlocutor", "Líder", "Intercomunicador"],
    correct: 0,
    cue: "Actos ceremoniales, simbólicos y firma de documentos oficiales corresponden a Hombre clave (o figura destacada)."
  },
  {
    id: "q114",
    type: "mcq",
    q: "Un gerente procura que su equipo se sienta motivado, orienta a quienes tienen dificultades y promueve el desarrollo de sus capacidades. ¿Qué papel está ejerciendo?",
    options: ["Líder", "Difusor", "Hombre clave", "Emprendedor"],
    correct: 0,
    cue: "Motivar, orientar y desarrollar al propio equipo es el rol de Líder (activo interno)."
  },
  {
    id: "q115",
    type: "mcq",
    q: "La jefa de un área mantiene contacto frecuente con responsables de otras organizaciones para intercambiar información y conservar vínculos de colaboración. ¿Qué papel describe mejor esta actividad?",
    options: ["Intercomunicador", "Interlocutor", "Difusor", "Centro del sistema"],
    correct: 0,
    cue: "Mantener redes de contactos externos para intercambiar información y colaborar es Intercomunicador (enlace)."
  },
  {
    id: "q116",
    type: "mcq",
    q: "Después de recibir un informe sobre cambios en las normas, un gerente selecciona los datos relevantes y los comparte con su equipo para orientar el trabajo. ¿Qué papel informativo realiza?",
    options: ["Difusor", "Interlocutor", "Centro del sistema", "Intercomunicador"],
    correct: 0,
    cue: "Distingue los 3 informativos: Centro del sistema (recibe/monitorea), Difusor (comparte hacia adentro), Interlocutor (informa hacia afuera)."
  },
  {
    id: "q117",
    type: "mcq",
    q: "Un gerente revisa reportes de ventas, comentarios de clientes y datos de producción para mantenerse al tanto de lo que ocurre dentro y fuera de la organización. ¿Qué papel desempeña principalmente?",
    options: ["Centro del sistema", "Difusor", "Intercomunicador", "Asignador de recursos"],
    correct: 0,
    cue: "Recopilar y monitorear información interna y externa para saber qué ocurre es Centro del sistema (monitor)."
  },
  {
    id: "q118",
    type: "mcq",
    q: "En una entrevista pública, la directora explica los resultados de la organización y responde preguntas de representantes de la comunidad. ¿Qué papel gerencial ejerce?",
    options: ["Interlocutor", "Intercomunicador", "Hombre clave", "Difusor"],
    correct: 0,
    cue: "Hablar como vocero hacia el público externo informando resultados y posturas es Interlocutor."
  },
  {
    id: "q119",
    type: "mcq",
    q: "Un gerente identifica una oportunidad de mejora y propone poner en marcha un nuevo servicio para responder a las necesidades de los usuarios. ¿Qué papel desempeña?",
    options: ["Emprendedor", "Asignador de recursos", "Líder", "Centro del sistema"],
    correct: 0,
    cue: "Detectar oportunidades e iniciar proyectos de mejora o innovación es el papel de Emprendedor."
  },
  {
    id: "q120",
    type: "mcq",
    q: "La dirección debe decidir cómo distribuir un presupuesto limitado entre capacitación, mantenimiento y adquisición de equipo. ¿Qué papel corresponde a esta decisión?",
    options: ["Asignador de recursos", "Negociador", "Emprendedor", "Solucionador de conflictos"],
    correct: 0,
    cue: "Repartir dinero, tiempo o equipo entre prioridades internas es Asignador de recursos."
  },
  {
    id: "q121",
    type: "mcq",
    q: "Dos departamentos discuten porque ambos necesitan utilizar el mismo equipo en horarios coincidentes. El gerente interviene para resolver el desacuerdo y restablecer la cooperación. ¿Qué papel ejerce?",
    options: ["Solucionador de conflictos", "Negociador", "Asignador de recursos", "Líder"],
    correct: 0,
    cue: "Atender crisis, choques internos o interrupciones imprevistas corresponde a Solucionador de conflictos."
  },
  {
    id: "q122",
    type: "mcq",
    q: "Durante la revisión de un contrato, una gerente acuerda con un proveedor los plazos, las condiciones de entrega y el precio final. ¿Qué papel gerencial está realizando?",
    options: ["Negociador", "Intercomunicador", "Asignador de recursos", "Interlocutor"],
    correct: 0,
    cue: "Representar a la organización para cerrar acuerdos de precios, plazos o contratos es Negociador."
  },
  {
    id: "q123",
    type: "mcq",
    q: "Una coordinadora asiste a una reunión con autoridades y firma un convenio como representante oficial de su institución. ¿Cuál es el papel que predomina?",
    options: ["Hombre clave", "Interlocutor", "Negociador", "Intercomunicador"],
    correct: 0,
    cue: "Firma oficial y presencia representativa/protocolaria sin regateo contractual ni vocería informativa es Hombre clave."
  },
  {
    id: "q124",
    type: "mcq",
    q: "Al detectar que el personal nuevo desconoce un procedimiento actualizado, el gerente organiza una sesión breve para transmitirles la información recibida. ¿Qué papel informativo ejemplifica?",
    options: ["Difusor", "Centro del sistema", "Líder", "Interlocutor"],
    correct: 0,
    cue: "Transmitir información recibida hacia los miembros internos del equipo es Difusor."
  },
  {
    id: "q125",
    type: "mcq",
    q: "Una gerente dedica tiempo a escuchar a sus colaboradores, dar retroalimentación y orientar su desempeño para que el equipo alcance las metas. ¿Qué papel realiza?",
    options: ["Líder", "Difusor", "Solucionador de conflictos", "Centro del sistema"],
    correct: 0,
    cue: "Guiar, escuchar y retroalimentar para el desempeño del equipo pertenece al rol de Líder."
  },
  {
    id: "q126",
    type: "mcq",
    q: "Un director mantiene conversaciones con asociaciones, proveedores y representantes de otras instituciones para construir relaciones de trabajo útiles para su organización. ¿Qué papel describe mejor su actividad?",
    options: ["Intercomunicador", "Interlocutor", "Negociador", "Hombre clave"],
    correct: 0,
    cue: "Construir y mantener red de vínculos externos útiles (sin estar firmando un contrato específico ni dando rueda de prensa) es Intercomunicador."
  },
  {
    id: "q127",
    type: "mcq",
    q: "Una organización necesita adquirir un sistema nuevo, pero también financiar la capacitación del personal. La gerente compara prioridades y decide qué proyectos recibirán recursos primero. ¿Qué papel desempeña?",
    options: ["Asignador de recursos", "Emprendedor", "Negociador", "Solucionador de conflictos"],
    correct: 0,
    cue: "Priorizar y decidir qué proyectos reciben financiamiento primero es Asignador de recursos."
  },

  // === HISTORIA, EVOLUCIÓN Y CONTEXTO ACTUAL ===
  {
    id: "q128",
    type: "mcq",
    q: "La administración consiste en organizar recursos humanos, materiales, económicos y tecnológicos para alcanzar ______ colectivos y organizacionales.",
    options: ["objetivos", "procedimientos", "principios", "reglamentos"],
    correct: 0,
    cue: "Los recursos se organizan para alcanzar objetivos (metas/fines) colectivos y organizacionales."
  },
  {
    id: "q129",
    type: "mcq",
    q: "Durante el periodo feudal surgieron los ______, organizaciones de artesanos de un mismo oficio, considerados antecedentes históricos de los sindicatos.",
    options: ["gremios", "virreinatos", "feudos", "ministerios"],
    correct: 0,
    cue: "En la Edad Media/feudalismo, los gremios agrupaban a maestros y oficiales de un mismo oficio."
  },
  {
    id: "q130",
    type: "mcq",
    q: "Las civilizaciones originarias de América desarrollaron formas de organización política, económica, agrícola, militar y ______.",
    options: ["religiosa", "industrial", "burocrática", "cibernética"],
    correct: 0,
    cue: "En las culturas originarias la autoridad solía vincular lo político, económico, agrícola, militar y religioso."
  },
  {
    id: "q131",
    type: "mcq",
    q: "En la antigüedad grecolatina se desarrolló el término ______, relacionado con la idea de quien está al servicio o subordinado a otro.",
    options: ["Ad minister", "Ad magistrum", "Ad imperium", "Sub ordinare"],
    correct: 0,
    cue: "Raíz etimológica latina: 'ad' (hacia/dirección) + 'minister' (subordinado o al servicio de)."
  },
  {
    id: "q132",
    type: "mcq",
    q: "Los mayas organizaron sus ciudades, la agricultura, los tributos y el ______.",
    options: ["comercio", "federalismo", "sindicalismo", "mercantilismo"],
    correct: 0,
    cue: "Los mayas destacaron en organización urbana, agrícola, tributaria y redes de comercio."
  },
  {
    id: "q133",
    type: "mcq",
    q: "Durante la época colonial se establecieron estructuras administrativas europeas, como los virreinatos, las audiencias y los gobiernos ______.",
    options: ["locales", "federales", "sindicales", "autónomos"],
    correct: 0,
    cue: "El aparato colonial se organizaba en virreinatos, audiencias y gobiernos locales (como cabildos/ayuntamientos)."
  },
  {
    id: "q134",
    type: "mcq",
    q: "Después de las independencias del siglo XIX, los países latinoamericanos tuvieron que organizar sus gobiernos, recaudar impuestos y construir ______ nacionales.",
    options: ["instituciones", "corporaciones", "audiencias", "cofradías"],
    correct: 0,
    cue: "Los nuevos Estados independientes tuvieron la tarea de crear sus propias instituciones nacionales."
  },
  {
    id: "q135",
    type: "mcq",
    q: "En México, en el año ______, surgió la carrera de Administración de Empresas en la Universidad Nacional Autónoma de México (UNAM).",
    options: ["1955", "1943", "1964", "1929"],
    correct: 0,
    cue: "Dato histórico exacto: la carrera de Administración de Empresas en la UNAM surgió en 1955."
  },
  {
    id: "q136",
    type: "mcq",
    q: "Durante la globalización y modernización aumentó la atención a la productividad, los costos y la ______.",
    options: ["competitividad", "centralización", "burocracia", "autosuficiencia"],
    correct: 0,
    cue: "Al abrirse los mercados globales, las empresas debieron vigilar productividad, costos y competitividad."
  },
  {
    id: "q137",
    type: "mcq",
    q: "La planificación agrícola, la coordinación del trabajo colectivo y la distribución de recursos fueron aportaciones de las ______ de América.",
    options: ["culturas originarias", "autoridades virreinales", "escuelas neoclásicas", "reformas borbónicas"],
    correct: 0,
    cue: "Estas prácticas administrativas existían ya en las culturas originarias antes del contacto europeo."
  },
  {
    id: "q138",
    type: "mcq",
    q: "En la época contemporánea, la administración se considera necesaria en toda actividad donde se persiga un fin común, incluyendo empresas, instituciones y ______.",
    options: [
      "actividades sociales y comunitarias",
      "transacciones únicamente bursátiles",
      "fábricas exclusivamente automatizadas",
      "dependencias exclusivamente militares"
    ],
    correct: 0,
    cue: "La universalidad de la administración abarca empresas, instituciones y actividades sociales y comunitarias."
  },
  {
    id: "q139",
    type: "mcq",
    q: "La creación de sistemas fiscales y ministerios durante el siglo XIX contribuyó al fortalecimiento de las ______.",
    options: ["instituciones públicas", "empresas transnacionales", "órdenes gremiales", "audiencias coloniales"],
    correct: 0,
    cue: "Ministerios y sistemas fiscales consolidaron las instituciones públicas de los Estados del siglo XIX."
  },
  {
    id: "q140",
    type: "mcq",
    q: "La incorporación de técnicas de planificación, supervisión y control durante la industrialización contribuyó a la ______ de la administración como disciplina profesional.",
    options: ["profesionalización", "privatización", "descentralización", "mercantilización"],
    correct: 0,
    cue: "La sistematización de estas técnicas consolidó la profesionalización de la administración."
  },
  {
    id: "q141",
    type: "mcq",
    q: "La mejora de los procesos y el aprovechamiento de los recursos permiten incrementar la ______ de las organizaciones.",
    options: ["productividad", "burocracia", "dependencia", "rotación"],
    correct: 0,
    cue: "Lograr mejores resultados aprovechando los recursos eleva directamente la productividad."
  },
  {
    id: "q142",
    type: "mcq",
    q: "La adopción de teorías administrativas de Europa, Estados Unidos y Japón representa la influencia ______ en la administración latinoamericana.",
    options: ["extranjera", "prehispánica", "comunitaria", "regional"],
    correct: 0,
    cue: "Las corrientes de Europa, EE. UU. y Japón constituyen la influencia extranjera en la región."
  },
  {
    id: "q143",
    type: "mcq",
    q: "Las pequeñas y medianas empresas (PyMEs) deben adaptarse a mercados cambiantes y administrar con frecuencia recursos ______.",
    options: ["limitados", "ilimitados", "monopólicos", "subsidiados"],
    correct: 0,
    cue: "Una característica central de las PyMEs es operar con recursos limitados frente a entornos cambiantes."
  },
  {
    id: "q144",
    type: "mcq",
    q: "La transparencia y el combate a la corrupción forman parte de la ética y la ______ social en las organizaciones.",
    options: ["responsabilidad", "rentabilidad", "competitividad", "autoridad"],
    correct: 0,
    cue: "Transparencia y probidad integran la ética y la responsabilidad social organizacional."
  },
  {
    id: "q145",
    type: "mcq",
    q: "El desarrollo sostenible busca equilibrar los resultados económicos con el bienestar de las personas y la protección ______.",
    options: ["ambiental", "arancelaria", "patrimonial", "jerárquica"],
    correct: 0,
    cue: "Triple eje de sostenibilidad: dimensión económica, bienestar social y protección ambiental."
  },
  {
    id: "q146",
    type: "mcq",
    q: "Una fábrica incorpora maquinaria y sistemas automatizados para agilizar sus operaciones y mejorar sus procesos. Esta decisión se relaciona con la transformación ______ de las organizaciones.",
    options: ["digital", "burocrática", "departamental", "artesanal"],
    correct: 0,
    cue: "Automatización y sistemas tecnológicos actuales forman parte de la transformación digital."
  },
  {
    id: "q147",
    type: "mcq",
    q: "Una organización distribuye las tareas agrícolas, planifica la producción y almacena alimentos para utilizarlos posteriormente. Estas prácticas se relacionan con las aportaciones administrativas de las civilizaciones ______.",
    options: ["prehispánicas", "industriales", "coloniales", "posmodernas"],
    correct: 0,
    cue: "Almacenamiento previsor, planeación agrícola y trabajo colectivo caracterizaron a las civilizaciones prehispánicas."
  },
  {
    id: "q148",
    type: "mcq",
    q: "Una pequeña empresa adapta un modelo de gestión internacional a sus recursos, necesidades y condiciones locales. Con ello pone en práctica la capacidad de adaptación e ______.",
    options: ["innovación", "importación", "improvisación", "inspección"],
    correct: 0,
    cue: "Ajustar modelos externos a la realidad propia requiere capacidad de adaptación e innovación."
  },
  {
    id: "q149",
    type: "mcq",
    q: "Un gobierno crea ministerios, establece mecanismos para recaudar impuestos y organiza instituciones nacionales después de alcanzar su independencia. Estas acciones corresponden al proceso de formación de los Estados nacionales del ______.",
    options: ["siglo XIX", "siglo XVIII", "siglo XX", "siglo XVII"],
    correct: 0,
    cue: "Las independencias latinoamericanas y la formación de los Estados nacionales ocurrieron en el siglo XIX."
  },
  {
    id: "q150",
    type: "mcq",
    q: "Una empresa divide sus actividades en departamentos de producción, ventas, contabilidad y personal para organizar mejor sus operaciones. Esta situación muestra una estructura de ______.",
    options: [
      "organización departamental",
      "administración gremial",
      "jerarquía informal",
      "gestión sistémica abierta"
    ],
    correct: 0,
    cue: "Agrupar tareas por áreas funcionales especializadas (producción, ventas, etc.) es organización departamental."
  },
  {
    id: "q151",
    type: "mcq",
    q: "Un administrador analiza la información de ventas para identificar tendencias y tomar decisiones fundamentadas. Esta acción aplica el análisis de ______ en la gestión contemporánea.",
    options: ["datos", "movimientos", "jerarquías", "tributos"],
    correct: 0,
    cue: "Decidir con base en tendencias cuantitativas de ventas es análisis de datos."
  },
  {
    id: "q152",
    type: "mcq",
    q: "Una organización capacita a sus trabajadores, mejora la comunicación y procura condiciones laborales adecuadas. Con estas acciones atiende el reto de la gestión del ______ humano.",
    options: ["talento", "esfuerzo", "recurso", "control"],
    correct: 0,
    cue: "Capacitación, comunicación y bienestar forman parte del reto contemporáneo de gestión del talento humano."
  },
  {
    id: "q153",
    type: "mcq",
    q: "Una organización incorpora inteligencia artificial y automatización para mejorar sus procesos. Para que esta transformación sea adecuada, debe utilizar la tecnología de manera ______.",
    options: ["responsable", "empírica", "exclusiva", "centralizada"],
    correct: 0,
    cue: "La adopción de IA y automatización exige un uso ético y responsable de la tecnología."
  },
  {
    id: "q154",
    type: "mcq",
    q: "Una empresa obtiene beneficios económicos, mejora las condiciones de sus trabajadores y reduce sus efectos negativos sobre la naturaleza. Al integrar estos tres aspectos, aplica el principio de desarrollo ______.",
    options: ["sostenible", "productivo", "corporativo", "competitivo"],
    correct: 0,
    cue: "Equilibrar economía + personas + naturaleza define el principio de desarrollo sostenible."
  },
  {
    id: "q155",
    type: "mcq",
    q: "Durante la Colonia, las autoridades controlaban los impuestos, la minería, el comercio y las tierras. Al mismo tiempo, las estructuras administrativas consolidaron sistemas de explotación y ______ social.",
    options: ["desigualdad", "movilidad", "autonomía", "cooperación"],
    correct: 0,
    cue: "La administración colonial concentró privilegios y consolidó sistemas de explotación y desigualdad social."
  },
  {
    id: "q156",
    type: "mcq",
    q: "Una empresa latinoamericana adopta una técnica administrativa extranjera, pero modifica sus procedimientos para responder a las condiciones económicas de su país. Esta decisión muestra la necesidad de adaptar los modelos internacionales a la realidad ______.",
    options: ["local", "colonial", "global", "industrial"],
    correct: 0,
    cue: "No basta copiar modelos extranjeros: deben ajustarse a la realidad local."
  },
  {
    id: "q157",
    type: "mcq",
    q: "Una civilización organiza la construcción de grandes obras, coordina trabajadores y distribuye recursos desde una autoridad central. Al comparar estas acciones con las empresas actuales, se identifica la presencia de funciones de organización y ______.",
    options: ["planificación", "auditoría", "sindicalización", "automatización"],
    correct: 0,
    cue: "Diseñar grandes obras y asignar trabajadores y recursos refleja funciones tempranas de organización y planificación."
  },
  {
    id: "q158",
    type: "mcq",
    q: "Una organización reduce sus costos, pero descuida la capacitación, el liderazgo y las condiciones laborales de sus empleados. Esta decisión perjudica el ______ de los trabajadores.",
    options: ["bienestar social", "rendimiento financiero", "control fiscal", "estatus jerárquico"],
    correct: 0,
    cue: "Descuidar condiciones laborales y desarrollo humano deteriora directamente el bienestar social del personal."
  },
  {
    id: "q159",
    type: "mcq",
    q: "Una organización busca mejorar sus resultados mediante la optimización de recursos y procesos, evitando desperdicios y actividades innecesarias. Con ello procura incrementar su ______ operativa.",
    options: ["eficiencia", "eficacia", "burocracia", "autoridad"],
    correct: 0,
    cue: "Ojo: evitar desperdicios y optimizar recursos es 'eficiencia'; alcanzar metas sin énfasis en recursos es 'eficacia'."
  },
  {
    id: "q160",
    type: "mcq",
    q: "Un administrador evalúa simultáneamente los costos, las condiciones laborales y las consecuencias ambientales antes de decidir sobre un nuevo proceso de producción. Esta decisión refleja una visión ______ de la organización.",
    options: ["integral", "mercantil", "unilateral", "técnica"],
    correct: 0,
    cue: "Considerar dimensiones económica, laboral y ambiental al mismo tiempo demuestra una visión integral."
  },
  {
    id: "q161",
    type: "mcq",
    q: "Una empresa decide invertir en procesos que reducen el impacto ambiental y favorecen el bienestar social, aunque los beneficios económicos no sean inmediatos. Esta situación demuestra que la dimensión ______ no debe ser el único criterio para administrar.",
    options: ["económica", "operativa", "jurídica", "tecnológica"],
    correct: 0,
    cue: "La administración contemporánea trasciende la dimensión económica como criterio único."
  },

  // === SÍNTESIS DE PAPELES GERENCIALES ===
  {
    id: "q162",
    type: "mcq",
    q: "¿Cuáles son los nombres completos y correctos de los papeles gerenciales identificados como papeles activos internos?",
    options: [
      "Líder, Difusor, Solucionador de conflictos y Asignador de recursos",
      "Líder, Difusor, Emprendedor y Asignador de recursos",
      "Hombre clave, Líder, Solucionador de conflictos y Negociador",
      "Líder, Centro del sistema, Solucionador de conflictos y Asignador de recursos"
    ],
    correct: 0,
    cue: "Activos internos (4): Líder, Difusor, Solucionador de conflictos y Asignador de recursos."
  },
  {
    id: "q163",
    type: "mcq",
    q: "¿Cuáles son los nombres completos y correctos de los papeles gerenciales considerados pasivos internos?",
    options: [
      "Hombre clave o figura destacada, Centro del sistema y Emprendedor",
      "Hombre clave o figura destacada, Difusor y Emprendedor",
      "Centro del sistema, Intercomunicador y Emprendedor",
      "Hombre clave o figura destacada, Centro del sistema y Asignador de recursos"
    ],
    correct: 0,
    cue: "Pasivos internos (3): Hombre clave o figura destacada, Centro del sistema y Emprendedor."
  },
  {
    id: "q164",
    type: "mcq",
    q: "¿Quién es el autor de los papeles gerenciales o administrativos vistos en clase?",
    options: ["Henry Mintzberg", "Henri Fayol", "Peter Drucker", "Chester Barnard"],
    correct: 0,
    cue: "Henry Mintzberg formuló la clasificación de los papeles o roles gerenciales."
  }
];
